import type { MouseEvent } from "react";

import { useCanGoBack, useRouter } from "@tanstack/react-router";

/**
 * For a back link: a plain click goes back to wherever the page opened from,
 * and the link's own route is the fallback when there is nowhere to go back to.
 */
export function useReturnClick() {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  return (event: MouseEvent<HTMLAnchorElement>) => {
    const plainClick =
      event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    if (!canGoBack || !plainClick || event.defaultPrevented) return;
    event.preventDefault();
    router.history.back();
  };
}
