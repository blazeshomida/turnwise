import type { NavigationDestination, RenderNavigationLink } from "../destination";

import { cn } from "cn";
import { PanelLeft } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { Fragment, useId, useRef } from "react";

import { Button } from "@/components/ui/button";

import { useBarScrub } from "../bar-scrub";
import { glassClass, slotIconClass, tabIndicatorClass } from "../styles";

interface IosTabBarProps<D extends NavigationDestination> {
  tabs: readonly D[];
  /** The search tab, shown apart at the trailing end as iOS 26 does. */
  search: D;
  activeId: string | undefined;
  renderLink: RenderNavigationLink<D>;
  /** Opens a tab picked by sliding across the bar. */
  onSelect: (tab: D) => void;
  /** Wide screens: a leading button that turns the bar into a sidebar. */
  onShowSidebar?: (() => void) | undefined;
}

/** A tab: its icon above a one-word label, with the shared pill behind it when selected. */
const tabClass = cn(
  "group/slot relative isolate flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1",
  "text-[10px] leading-none font-[550] text-foreground no-underline",
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
);

const circleClass = cn(
  "relative flex size-[62px] flex-none items-center justify-center rounded-full text-foreground",
  glassClass,
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
);

/**
 * An iOS 26 style tab bar: a floating capsule of labelled tabs in the chrome's
 * translucent material, with the search tab as its own circle at the trailing
 * end. The selected tab's pill moves between tabs and follows a press that
 * slides across the bar, as in the template's bar. It only navigates; screen
 * actions live in each screen's toolbar.
 */
export function IosTabBar<D extends NavigationDestination>({
  tabs,
  search,
  activeId,
  renderLink,
  onSelect,
  onShowSidebar,
}: IosTabBarProps<D>) {
  const reduceMotion = useReducedMotion();
  const layoutGroupId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const activeTab = tabs.some(({ id }) => id === activeId) ? activeId : undefined;
  const scrub = useBarScrub({
    track: trackRef,
    enabled: true,
    activeSlot: activeTab,
    onSelect(slot) {
      const tab = tabs.find(({ id }) => id === slot);
      if (tab && slot !== activeTab) onSelect(tab);
    },
  });
  const SearchIcon = search.icon;
  return (
    // The bar fills the width between the screen's margins: the tabs capsule
    // takes what the search circle leaves, and each tab gets an equal share.
    <nav aria-label="Tabs" className="flex w-full min-w-0 items-center gap-2">
      {onShowSidebar && (
        <Button
          variant="ghost"
          className={cn(circleClass, "size-11")}
          aria-label="Show sidebar"
          onClick={onShowSidebar}
        >
          <PanelLeft aria-hidden="true" />
        </Button>
      )}
      <div className={cn("relative flex h-[62px] min-w-0 flex-1 rounded-full p-1", glassClass)}>
        <LayoutGroup id={layoutGroupId}>
          <div
            ref={trackRef}
            className="relative isolate flex min-w-0 flex-1 touch-pan-y select-none"
            data-scrubbing={scrub.active}
            {...scrub.handlers}
          >
            {tabs.map((tab) => {
              const { id, label, icon: Icon } = tab;
              const selected = activeTab === id;
              return (
                <Fragment key={id}>
                  {renderLink(tab, {
                    className: tabClass,
                    "data-mobile-slot": id,
                    "data-selected": selected,
                    "data-scrub-over": scrub.over === id,
                    children: (
                      <>
                        {selected && !scrub.active && (
                          <motion.span
                            aria-hidden="true"
                            className={cn(tabIndicatorClass, "inset-0")}
                            layoutId="active-tab"
                            layout="position"
                            initial={false}
                            transition={{
                              layout: {
                                duration: reduceMotion ? 0 : 0.24,
                                ease: [0.2, 0.8, 0.2, 1],
                              },
                            }}
                          />
                        )}
                        <Icon aria-hidden="true" strokeWidth={1.8} className={slotIconClass} />
                        {label}
                      </>
                    ),
                  })}
                </Fragment>
              );
            })}
            {scrub.active ? (
              <motion.span
                aria-hidden="true"
                className={cn(tabIndicatorClass, "inset-y-0 left-0")}
                style={{ x: scrub.left, width: scrub.width, borderRadius: 999 }}
              />
            ) : null}
          </div>
        </LayoutGroup>
      </div>
      {renderLink(search, {
        className: circleClass,
        "data-mobile-slot": search.id,
        "data-selected": activeId === search.id,
        children: (
          <>
            {activeId === search.id && (
              <span aria-hidden="true" className={cn(tabIndicatorClass, "inset-1")} />
            )}
            <SearchIcon aria-hidden="true" strokeWidth={1.8} className="size-6" />
            <span className="sr-only">{search.label}</span>
          </>
        ),
      })}
    </nav>
  );
}
