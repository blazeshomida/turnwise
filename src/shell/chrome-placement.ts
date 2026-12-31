import { useState, useSyncExternalStore } from "react";

/** Where the chrome sits, so the page can leave room for it. */
export type ChromePlacement = "bottom" | "top" | "sidebar";

/** Tablets and wider: the tab bar moves to the top and can become a sidebar. */
const wideQuery = "(min-width: 768px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(wideQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Whether the screen is wide; rendering on the server assumes a phone. */
function useWideScreen() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(wideQuery).matches,
    () => false,
  );
}

/** The chrome's placement: bottom on phones, top or sidebar on wide screens. */
export function useChromePlacement() {
  const wide = useWideScreen();
  const [widePlacement, setWidePlacement] = useState<"top" | "sidebar">("top");
  const placement: ChromePlacement = wide ? widePlacement : "bottom";
  const onPlacementChange = (next: ChromePlacement) => {
    if (next !== "bottom") setWidePlacement(next);
  };
  return { placement, onPlacementChange };
}
