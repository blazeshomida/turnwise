import type { RefObject } from "react";

import { useEffect } from "react";

/** The attribute on <html> while a sheet is on screen, opening, open or closing. */
export const sheetOpenAttribute = "data-sheet-open";

/** The room iOS leaves above a full-height sheet, so a full sheet reads as all the way up. */
const topGap = 22;

/**
 * How far up the sheet is, from 0 (off screen) to 1 (full height): its visible
 * height against the tallest a sheet can be. It follows the sheet's real
 * position, so opening, dragging, settling on a detent and closing all move it.
 */
function depthOf(sheet: HTMLElement) {
  const viewport = window.innerHeight;
  const visible = viewport - sheet.getBoundingClientRect().top;
  return Math.min(1, Math.max(0, visible / (viewport - topGap)));
}

function setDepth(root: HTMLElement, depth: number) {
  root.style.setProperty("--sheet-depth", depth.toFixed(3));
  // The blur moves in quarter steps: a new blur radius repaints the whole page, so fewer
  // distinct radii keep dragging smooth, while the scale and dim follow every frame.
  root.style.setProperty("--sheet-blur", `${Math.round(depth * 8) / 4}px`);
}

/**
 * Drives the app's response to a sheet frame by frame while the sheet is on
 * screen: the higher the sheet, the darker the dim and the smaller and blurrier
 * the app behind it. It writes the depth to <html>, where the backdrop and the
 * app's layers read it (SheetIndent.tsx), along with the page's scroll position
 * so the page shrinks about the middle of the screen.
 */
export function useSheetDepth(sheet: RefObject<HTMLElement | null>, present: boolean) {
  useEffect(() => {
    if (!present) return undefined;
    const root = document.documentElement;
    root.style.setProperty("--sheet-scroll", `${window.scrollY}px`);
    root.setAttribute(sheetOpenAttribute, "");
    let frame = 0;
    const tick = () => {
      if (sheet.current) setDepth(root, depthOf(sheet.current));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      setDepth(root, 0);
      root.removeAttribute(sheetOpenAttribute);
    };
  }, [present, sheet]);
}
