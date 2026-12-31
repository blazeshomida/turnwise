import { cn } from "cn";

/*
 * Tailwind class names that several navigation parts share. A class that only
 * one component uses lives in that component.
 */

/**
 * shadcn's translucent menu surface, with the same classes its preset gives
 * the menus in components/ui (see dropdown-menu.tsx): the popover colour at
 * 70%, a faint foreground ring and shadow-lg, with the 2xl backdrop blur and
 * 150% saturation on a layer behind the content. The chrome's own surfaces
 * (tab bar, round buttons, capsules) use it so they match those menus. The
 * element needs a position (relative, absolute or fixed) for the layer.
 */
export const glassClass = cn(
  "isolate bg-popover/70 shadow-lg ring-1 ring-foreground/5 dark:ring-foreground/10",
  "before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] before:backdrop-blur-2xl before:backdrop-saturate-150",
);

/**
 * The 60px glass circle beside the bar: each screen's own action. It fades away
 * while its menu or sheet takes the chrome's place.
 */
export const roundActionClass = cn(
  "relative size-15 rounded-full text-foreground [&_svg:not([class*='size-'])]:size-5.5",
  glassClass,
  "focus-outline-inset focus-visible:border-transparent focus-visible:ring-0",
  "hover:bg-popover/70 dark:hover:bg-popover/70",
);

/** The selected tab's pill, shared by both tab bars; it moves between tabs and follows a scrub. */
export const tabIndicatorClass =
  "pointer-events-none absolute -z-1 rounded-[inherit] bg-foreground/10 shadow-[0_1px_3px_rgb(0_0_0/8%)]";

export const sectionLabelClass = "px-3 text-sm text-muted-foreground";

/**
 * One of the bar's four slots. Every icon is full strength in both themes, as
 * in Linear; the pill marks the selection. The overrides undo the ghost
 * Button's sizing, fills and ring for More, which shares these classes.
 */
export const slotClass = cn(
  "group/slot relative isolate flex h-full min-w-0 flex-col items-center justify-center gap-1 rounded-full border-0 bg-transparent px-0.5",
  "text-[10px] leading-[1.2] font-[550] text-foreground no-underline transition-colors duration-160 ease-[ease] motion-reduce:duration-0",
  "hover:bg-transparent aria-expanded:bg-transparent dark:hover:bg-transparent",
  "focus-visible:border-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid",
);

/** A slot's icon grows a little while a scrub across the bar is over its slot. */
export const slotScrubScaleClass =
  "[transition:scale_260ms_var(--ease-corner-spring)] in-data-[scrubbing=true]:group-data-[scrub-over=true]/slot:scale-112";
export const slotIconClass = cn("size-5.5 flex-none", slotScrubScaleClass);
