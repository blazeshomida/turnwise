import type { NavigationDestination, RenderNavigationLink } from "./destination";
import type { FocusEvent, ReactNode, Ref, RefObject } from "react";

import { Menu } from "@base-ui/react/menu";
import { cn } from "cn";
import { ArrowUpDown, ChevronsUpDown } from "lucide-react";

import { Button } from "@/components/ui/button";

import { MorphMenuPopup } from "./MorphMenuPopup";
import { slotClass, slotIconClass, slotScrubScaleClass } from "./styles";

export type MenuSheet = "customize";

/** A menu row with Luma's sizes and corners that nest inside a 22px menu with 6px padding. */
const menuItemClass = cn(
  "flex cursor-default items-center gap-2.5 rounded-[calc(var(--radius-3xl)-(--spacing(1.5)))] px-3 py-2 text-sm font-medium outline-hidden select-none",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
);

interface MoreButtonProps {
  /** The current destination when it lives under More, not in the bar. */
  current: NavigationDestination | undefined;
  indicator: ReactNode;
  open: boolean;
  menuId: string;
  ref: Ref<HTMLButtonElement>;
  /** A scrub across the bar is over this slot. */
  scrubOver?: boolean;
  onToggle: () => void;
}

/**
 * The bar's fourth slot. It discloses the menu that grows out of the bar. It
 * isn't a Base UI Menu.Trigger, which opens on press: a press here may become a
 * scrub across the bar (bar-scrub.ts), so the menu opens on a tap or on release.
 */
export function MoreButton({
  current,
  indicator,
  open,
  menuId,
  ref,
  scrubOver = false,
  onToggle,
}: MoreButtonProps) {
  const CurrentIcon = current?.icon;
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="lg"
      className={slotClass}
      data-mobile-slot="more"
      data-selected={current !== undefined}
      data-scrub-over={scrubOver}
      aria-label={current ? `More, current destination: ${current.label}` : "More"}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={open ? menuId : undefined}
      onClick={onToggle}
    >
      {indicator}
      {CurrentIcon ? (
        // The current destination under More, with a small chevron; the margin offsets
        // the chevron so the destination's icon stays centred.
        <span
          className={cn(
            "ml-3.5 inline-flex max-w-full items-center gap-0.5 overflow-hidden whitespace-nowrap",
            slotScrubScaleClass,
          )}
        >
          <CurrentIcon aria-hidden="true" strokeWidth={1.8} className="size-5.5 flex-none" />
          <ChevronsUpDown aria-hidden="true" className="size-3 flex-none text-muted-foreground" />
        </span>
      ) : (
        <ChevronsUpDown aria-hidden="true" strokeWidth={1.8} className={slotIconClass} />
      )}
    </Button>
  );
}

interface OverflowMenuProps<D extends NavigationDestination> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Called once the menu has finished closing, for a sheet that waits on it. */
  onClosed: () => void;
  menuId: string;
  /** The bar's frame: the menu grows out of the whole bar, which fades while it is open. */
  bar: RefObject<HTMLElement | null>;
  /** More, where focus returns when the menu closes. */
  more: RefObject<HTMLButtonElement | null>;
  container?: RefObject<HTMLElement | null> | undefined;
  destinations: readonly D[];
  appName: string;
  renderLink: RenderNavigationLink<D>;
  onOpenSheet?: ((sheet: MenuSheet) => void) | undefined;
}

/**
 * Base UI focuses the menu itself when it opens from a press; More's menu moves
 * that focus on to the current destination, so arrow keys go on from there.
 */
function focusCurrent(event: FocusEvent<HTMLElement>) {
  if (event.target !== event.currentTarget) return;
  event.currentTarget
    .querySelector<HTMLElement>('[aria-current="page"]')
    ?.focus({ preventScroll: true });
}

/** The More menu: the app's name and Customize, then the visible destinations that aren't tabs, as links. */
export function OverflowMenu<D extends NavigationDestination>({
  open,
  onOpenChange,
  onClosed,
  menuId,
  bar,
  more,
  container,
  destinations,
  appName,
  renderLink,
  onOpenSheet,
}: OverflowMenuProps<D>) {
  return (
    <Menu.Root
      open={open}
      onOpenChange={(next) => onOpenChange(next)}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen) onClosed();
      }}
    >
      <Menu.Portal container={container}>
        {/* A negative offset lays the menu over the bar, anchored at its bottom centre. */}
        <Menu.Positioner
          anchor={bar}
          side="top"
          align="center"
          sideOffset={({ anchor }) => -anchor.height}
          // The surface starts as the whole bar (Base UI's anchor size).
          className="z-30 [--morph-h:var(--anchor-height,60px)] [--morph-w:var(--anchor-width,298px)]"
        >
          <MorphMenuPopup
            id={menuId}
            open={open}
            source={bar}
            corner="bottom-center"
            radius={32}
            // The bar's own shadow, so the open menu reads as the bar grown taller.
            className="shadow-[0_8px_24px_rgb(0_0_0/12%)]"
            // MorphMenuPopup makes it as wide as the bar; the list scrolls past the space kept above it.
            contentClassName="flex max-h-[calc(100dvh-100px)] flex-col p-2.5"
            aria-label="All destinations"
            finalFocus={more}
            onFocus={focusCurrent}
          >
            <Menu.Group className="flex flex-none items-center justify-between border-b border-border pb-2">
              {/* The lab's header opened a workspace switcher; a todo app has one space, so it names the app. */}
              <Menu.GroupLabel className="px-3 font-medium">{appName}</Menu.GroupLabel>
              {onOpenSheet && (
                <Menu.Item
                  nativeButton
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-lg"
                      className="touch-target-44 focus-outline-inset focus-visible:border-transparent focus-visible:ring-0"
                    />
                  }
                  aria-haspopup="dialog"
                  aria-label="Customize tabs"
                  onClick={() => onOpenSheet("customize")}
                >
                  <ArrowUpDown aria-hidden="true" size={19} />
                </Menu.Item>
              )}
            </Menu.Group>
            <div
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain pt-1"
              data-morph-rows=""
            >
              {destinations.map((destination) => {
                const { id, label, icon: Icon } = destination;
                return (
                  <Menu.LinkItem
                    key={id}
                    closeOnClick
                    label={label}
                    render={renderLink(destination, {
                      className: cn(
                        menuItemClass,
                        "focus-outline-inset",
                        "cursor-pointer hover:bg-foreground/10 aria-[current=page]:bg-foreground/10",
                      ),
                      "data-menu-destination": id,
                      children: (
                        <>
                          <Icon aria-hidden="true" />
                          {label}
                        </>
                      ),
                    })}
                  />
                );
              })}
            </div>
          </MorphMenuPopup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
