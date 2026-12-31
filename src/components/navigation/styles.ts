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

/** The selected tab's pill; it moves between tabs and follows a scrub. */
export const tabIndicatorClass =
  "pointer-events-none absolute -z-1 rounded-[inherit] bg-foreground/10 shadow-[0_1px_3px_rgb(0_0_0/8%)]";

export const sectionLabelClass = "px-3 text-sm text-muted-foreground";

/** A slot's icon grows a little while a scrub across the bar is over its slot. */
const slotScrubScaleClass =
  "[transition:scale_260ms_var(--ease-corner-spring)] in-data-[scrubbing=true]:group-data-[scrub-over=true]/slot:scale-112";
export const slotIconClass = cn("size-5.5 flex-none", slotScrubScaleClass);
