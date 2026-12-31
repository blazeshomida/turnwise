import type { NavigationDestination, RenderNavigationLink } from "./destination";
import type { MenuSheet } from "./OverflowMenu";
import type { ComponentType, ReactNode, RefObject } from "react";

import { cn } from "cn";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Fragment, useEffect, useId, useRef, useState } from "react";

import { useBarScrub } from "./bar-scrub";
import { barDestinations, overflowDestinations, slotFor } from "./destination";
import { LayoutFooter } from "./Layout";
import { reducedFade, sourceHidden, sourceIn, sourceOut, sourceShown } from "./menu-motion";
import { OverflowMenu, MoreButton } from "./OverflowMenu";
import {
  glassClass,
  slotClass,
  slotIconClass,
  tabIndicatorClass as indicatorClass,
} from "./styles";

// Bar geometry follows the reference design. The menus that take the chrome's place
// (More out of the whole bar, Create out of its button) share menu-motion.ts.

interface ActionControl {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export interface ScreenActionControl extends ActionControl {
  /** The whole bottom chrome (bar and action), for a menu that grows from all of it. */
  chrome: HTMLElement | null;
}

interface TabBarProps<D extends NavigationDestination> {
  destination: D | undefined;
  destinations: readonly D[];
  appName: string;
  renderLink: RenderNavigationLink<D>;
  onSelect: (destination: D) => void;
  subscribeToNavigation: (onNavigate: () => void) => () => void;
  renderAction?: (control: ScreenActionControl) => ReactNode;
  Editor?: ComponentType<ActionControl & { finalFocus: RefObject<HTMLButtonElement | null> }>;
  /** Where the More menu portals to, so it takes the app's theme. */
  portalContainer?: RefObject<HTMLElement | null> | undefined;
}

/** How a menu's source shrinks, blurs and fades while the menu takes its place. */
function sourceMotion(hidden: boolean, reduceMotion: boolean | null) {
  if (reduceMotion) return { animate: { opacity: hidden ? 0 : 1 }, transition: reducedFade };
  return hidden
    ? { animate: sourceHidden, transition: sourceOut }
    : { animate: sourceShown, transition: sourceIn };
}

export function TabBar<D extends NavigationDestination>({
  destination,
  destinations,
  appName,
  renderLink,
  onSelect,
  subscribeToNavigation,
  renderAction,
  Editor,
  portalContainer,
}: TabBarProps<D>) {
  const tabs = barDestinations(destinations);
  const activeSlot = slotFor(destination, destinations);
  const [menuOpen, setMenuOpen] = useState(false);
  const [actionOpen, setActionOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const layoutGroupId = useId();
  const menuId = useId();
  const moreRef = useRef<HTMLButtonElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  // State, not a ref: the screen's action reads the chrome while rendering.
  const [chrome, setChrome] = useState<HTMLElement | null>(null);
  const trackRef = useRef<HTMLElement>(null);
  const [sheet, setSheet] = useState<MenuSheet | null>(null);
  // Customize closes the menu first; its sheet opens once focus is back on More.
  const pendingSheet = useRef<MenuSheet | null>(null);
  // A menu takes the place of what it grows from: More's the bar, the screen action's the
  // whole chrome (bar and action). That source shrinks, blurs and fades on one motion.
  const barMotion = sourceMotion(menuOpen, reduceMotion);
  const chromeMotion = sourceMotion(actionOpen, reduceMotion);

  const indicator = (
    <motion.span
      aria-hidden="true"
      className={cn(indicatorClass, "inset-0")}
      data-mobile-indicator=""
      layoutId="active-slot"
      // Only the position animates between slots; the size is always the slot's own,
      // so a measurement taken while the bar is mid-transform can't distort it.
      layout="position"
      initial={false}
      transition={{ layout: { duration: reduceMotion ? 0 : 0.24, ease: [0.2, 0.8, 0.2, 1] } }}
    />
  );

  // Press and slide across the bar to pick a tab; releasing on More opens the menu.
  const scrub = useBarScrub({
    track: trackRef,
    enabled: !menuOpen && !actionOpen,
    activeSlot,
    onSelect(slot) {
      if (slot === "more") {
        setMenuOpen(true);
        return;
      }
      const tab = tabs.find(({ id }) => id === slot);
      if (tab && slot !== activeSlot) onSelect(tab);
    },
  });
  // While scrubbing, the indicator follows the finger instead of sitting in its slot.
  const slotIndicator = scrub.active ? null : indicator;

  // History traversal can change destinations without pressing a menu link. Both menus
  // close, since the next screen may have no action to close its menu from.
  useEffect(
    () =>
      subscribeToNavigation(() => {
        setMenuOpen(false);
        setActionOpen(false);
      }),
    [subscribeToNavigation],
  );

  function openSheet(next: MenuSheet) {
    pendingSheet.current = next;
    setMenuOpen(false);
  }

  function openPendingSheet() {
    if (!pendingSheet.current) return;
    setSheet(pendingSheet.current);
    pendingSheet.current = null;
  }

  function closeSheet(isOpen: boolean) {
    if (!isOpen) setSheet(null);
  }

  return (
    // The floating chrome: the bar grows upward into the More menu, and the screen's action sits beside it.
    // The chrome takes its view-transition-name only during a page transition (see index.css).
    <LayoutFooter
      ref={setChrome}
      className="[:root:active-view-transition_&]:[view-transition-name:tab-bar]"
    >
      {/* The footer is the action menu's anchor and keeps its size; the row inside it
          shrinks, blurs and fades while that menu grows out of the whole chrome. */}
      <motion.div
        className="flex w-full min-w-0 origin-bottom items-end justify-center gap-2"
        inert={actionOpen}
        initial={false}
        {...chromeMotion}
      >
        {/* The anchor holds the bar's place in the row and its resting size, so Create stays
          put and the More menu grows out of the whole bar while the bar itself fades. */}
        <div
          ref={anchorRef}
          // Three tabs plus More at 72px each, shrinking to fit narrow screens.
          className="relative h-15 w-[298px] min-w-0 flex-[0_1_auto]"
        >
          <motion.div
            // While Create's menu is open the bar can't be pressed; while More's is, the
            // open menu stands in for it, so the faded bar leaves the tab order.
            className="absolute inset-0 origin-bottom"
            inert={menuOpen}
            initial={false}
            {...barMotion}
          >
            <div
              // The glass sits on the frame's bottom edge, centred.
              className={cn(
                "absolute inset-x-0 bottom-0 isolate mx-auto h-15 w-full overflow-hidden rounded-[30px]",
                glassClass,
              )}
            >
              <LayoutGroup id={layoutGroupId}>
                <nav
                  ref={trackRef}
                  aria-label="Mobile destinations"
                  // Inset 4px on every side, so the pills (radius 26) are concentric with the bar (30).
                  // Vertical swipes still scroll the page; sideways ones scrub across the tabs (bar-scrub.ts).
                  className="absolute inset-1 isolate grid touch-pan-y grid-cols-4 select-none"
                  data-scrubbing={scrub.active}
                  {...scrub.handlers}
                >
                  {tabs.map((tab) => {
                    const { id, label, icon: Icon } = tab;
                    return (
                      <Fragment key={id}>
                        {renderLink(tab, {
                          className: slotClass,
                          "data-mobile-slot": id,
                          "data-selected": activeSlot === id,
                          "data-scrub-over": scrub.over === id,
                          children: (
                            <>
                              {activeSlot === id && slotIndicator}
                              <Icon
                                aria-hidden="true"
                                strokeWidth={1.8}
                                className={slotIconClass}
                              />
                              <span className="sr-only">{label}</span>
                            </>
                          ),
                        })}
                      </Fragment>
                    );
                  })}
                  <MoreButton
                    ref={moreRef}
                    current={activeSlot === "more" ? destination : undefined}
                    // The indicator stays on the route's slot until a new destination is chosen.
                    indicator={activeSlot === "more" ? slotIndicator : null}
                    scrubOver={scrub.over === "more"}
                    open={menuOpen}
                    menuId={menuId}
                    onToggle={() => setMenuOpen((open) => !open)}
                  />
                  {scrub.active ? (
                    <motion.span
                      aria-hidden="true"
                      // Its pill radius is set inline, because the track it sits in has none.
                      className={cn(indicatorClass, "inset-y-0 left-0")}
                      data-mobile-scrub-indicator=""
                      style={{ x: scrub.left, width: scrub.width, borderRadius: 999 }}
                    />
                  ) : null}
                </nav>
              </LayoutGroup>
            </div>
          </motion.div>
        </div>
        {renderAction?.({ open: actionOpen, onOpenChange: setActionOpen, chrome })}
      </motion.div>
      <OverflowMenu
        open={menuOpen}
        onOpenChange={setMenuOpen}
        onClosed={openPendingSheet}
        menuId={menuId}
        bar={anchorRef}
        more={moreRef}
        container={portalContainer}
        destinations={overflowDestinations(destinations)}
        appName={appName}
        renderLink={renderLink}
        onOpenSheet={Editor ? openSheet : undefined}
      />
      {Editor && (
        <Editor open={sheet === "customize"} onOpenChange={closeSheet} finalFocus={moreRef} />
      )}
    </LayoutFooter>
  );
}
