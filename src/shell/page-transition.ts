import { destinationForPath } from "./destinations";

/**
 * Safari's own edge swipe already animates going back; the popstate it fires
 * says so with hasUAVisualTransition. That navigation skips our slide, so the
 * page doesn't slide a second time.
 */
let browserAnimatedBack = false;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", (event) => {
    browserAnimatedBack = event.hasUAVisualTransition;
  });
}

/** Takes the flag for the navigation it belongs to. */
function takeBrowserAnimatedBack() {
  const animated = browserAnimatedBack;
  browserAnimatedBack = false;
  return animated;
}

/** The router's own key for a history entry's position. */
const historyIndex = "__TSR_index";

/** The parts of a router location a page transition looks at. */
interface PageLocation {
  pathname: string;
  state: { [historyIndex]: number };
}

interface LocationChange<L extends PageLocation> {
  fromLocation?: L | undefined;
  toLocation: L;
  pathChanged: boolean;
}

/**
 * A session's timer, /solve/$sessionId. Switching between sessions changes the
 * timer in place, so it never slides, even when history moves between them.
 */
function isSessionTimer(pathname: string) {
  const [area, session, ...rest] = pathname.split("/").filter(Boolean);
  return area === "solve" && session !== undefined && session !== "sessions" && rest.length === 0;
}

/**
 * The view transition for a navigation, as iOS moves between screens: within
 * an area, a new page pushes in from the right and going back pops it off. A
 * tab switch, a sheet route, a replaced entry (such as a segmented control),
 * a switch between sessions and a search-only change don't animate, and neither does a back the browser
 * already animated.
 *
 * `isSheet` says whether a location is a sheet route, which slides up on its
 * own. Back is told apart from push by the history index the router keeps.
 */
export function pageTransitionTypes<L extends PageLocation>(
  { fromLocation, toLocation, pathChanged }: LocationChange<L>,
  isSheet: (location: L) => boolean,
): string[] | false {
  const browserAnimated = takeBrowserAnimatedBack();
  if (!fromLocation || !pathChanged || browserAnimated) return false;
  const fromArea = destinationForPath(fromLocation.pathname)?.id;
  const toArea = destinationForPath(toLocation.pathname)?.id;
  if (fromArea !== toArea) return false;
  if (isSheet(fromLocation) || isSheet(toLocation)) return false;
  if (isSessionTimer(fromLocation.pathname) && isSessionTimer(toLocation.pathname)) return false;
  const from = fromLocation.state[historyIndex];
  const to = toLocation.state[historyIndex];
  if (to === from) return false;
  return to < from ? ["pop"] : ["push"];
}
