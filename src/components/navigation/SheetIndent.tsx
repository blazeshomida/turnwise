import type { ReactNode } from "react";

import { cn } from "cn";

/**
 * While a sheet is on screen (the attribute that useSheetDepth sets on <html>),
 * the app scales down, moves down a little and blurs, by the sheet's depth
 * (sheet-depth.ts): nothing with the sheet off screen, the most at full height.
 * Each layer clips itself, and clip-path applies after the filter, so the blur
 * stays inside its edges rather than glowing into the black around the card.
 */
const recedeClass = cn(
  "[:root[data-sheet-open]_&]:[transform:translateY(calc(10px*var(--sheet-depth,0)))_scale(calc(1_-_0.07*var(--sheet-depth,0)))]",
  "[:root[data-sheet-open]_&]:[filter:blur(var(--sheet-blur,0px))]",
);

/**
 * The page behind every sheet. While a sheet is open it recedes as one rounded
 * card: it is clipped to the screen it shows, with rounded corners, then scaled
 * about the screen's centre.
 */
export function PageIndent({
  className,
  children,
}: {
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "min-h-dvh bg-background",
        recedeClass,
        "[:root[data-sheet-open]_&]:origin-[50%_calc(var(--sheet-scroll,0px)_+_50dvh)]",
        "[:root[data-sheet-open]_&]:[clip-path:inset(var(--sheet-scroll,0px)_0_calc(100%_-_var(--sheet-scroll,0px)_-_100dvh)_round_calc(28px*var(--sheet-depth,0)))]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * The fixed chrome behind every sheet. It sits in a layer the size of the
 * screen, so it recedes with the page about the same centre and stays where
 * it is when the transform gives it a new containing block.
 */
export function ChromeIndent({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-20 *:pointer-events-auto",
        recedeClass,
        "[:root[data-sheet-open]_&]:[clip-path:inset(0)]",
      )}
    >
      {children}
    </div>
  );
}
