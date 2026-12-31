import type { ReactNode } from "react";

import { Drawer } from "@base-ui/react/drawer";
import { cn } from "cn";
import { useLayoutEffect } from "react";

/**
 * How far a sheet pushes the app back, from 0 to 1: all the way at full height,
 * a little less at a lower detent (Base UI's swipe progress runs from 0 at the
 * tallest detent to 1 at the lowest), and back to 0 as the sheet closes.
 */
const depthClass = "data-active:[--sheet-depth:calc(1_-_0.4*var(--drawer-swipe-progress,0))]";

/**
 * The app scales down, moves down a little and blurs slightly behind an open
 * sheet, as on iOS. Each layer clips itself, and clip-path applies after the
 * filter, so the blur stays inside its edges rather than glowing into the
 * black around the card.
 */
const recedeClass = cn(
  depthClass,
  "transition-[transform,clip-path,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "data-active:[transform:translateY(calc(10px*var(--sheet-depth)))_scale(calc(1_-_0.07*var(--sheet-depth)))]",
  "data-active:[filter:blur(calc(2px*var(--sheet-depth)))]",
);

/**
 * Keeps the page's scroll position in a variable while a sheet is open, so the
 * page scales about the middle of the screen rather than the top of the page.
 */
function ScrollOrigin({ active }: { active: boolean }) {
  useLayoutEffect(() => {
    if (active) document.documentElement.style.setProperty("--sheet-scroll", `${window.scrollY}px`);
  }, [active]);
  return null;
}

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
    <Drawer.Indent
      className={cn(
        "min-h-dvh bg-background",
        recedeClass,
        "data-active:origin-[50%_calc(var(--sheet-scroll,0px)_+_50dvh)]",
        "data-active:[clip-path:inset(var(--sheet-scroll,0px)_0_calc(100%_-_var(--sheet-scroll,0px)_-_100dvh)_round_calc(28px*var(--sheet-depth)))]",
        className,
      )}
      render={(props, state) => (
        <div {...props}>
          <ScrollOrigin active={state.active} />
          {props.children}
        </div>
      )}
    >
      {children}
    </Drawer.Indent>
  );
}

/**
 * The fixed chrome behind every sheet. It sits in a layer the size of the
 * screen, so it recedes with the page about the same centre and stays where
 * it is when the transform gives it a new containing block.
 */
export function ChromeIndent({ children }: { children: ReactNode }) {
  return (
    <Drawer.Indent
      className={cn(
        "pointer-events-none fixed inset-0 z-20 *:pointer-events-auto",
        recedeClass,
        "data-active:[clip-path:inset(0)]",
      )}
    >
      {children}
    </Drawer.Indent>
  );
}
