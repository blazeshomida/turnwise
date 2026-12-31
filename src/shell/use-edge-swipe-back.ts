import { useCanGoBack, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

/** How close to the left edge a swipe must start, and how far it must travel. */
const edgeWidth = 24;
const swipeDistance = 72;

/**
 * Swipe right from the left edge to go back, as on iOS. Only in the installed
 * app: in a browser tab, Safari's own edge swipe already goes back.
 */
export function useEdgeSwipeBack() {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches;
    if (!standalone || !canGoBack) return undefined;
    let start: { x: number; y: number } | null = null;
    const onDown = (event: PointerEvent) => {
      start =
        event.pointerType === "touch" && event.clientX <= edgeWidth
          ? { x: event.clientX, y: event.clientY }
          : null;
    };
    const onUp = (event: PointerEvent) => {
      if (!start) return;
      const dx = event.clientX - start.x;
      const dy = Math.abs(event.clientY - start.y);
      start = null;
      if (dx >= swipeDistance && dy < dx / 2) router.history.back();
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [canGoBack, router]);
}
