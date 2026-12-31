import { destinationForPath } from "./destinations";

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
 * The view transition for a navigation, as iOS moves between screens: within
 * an area, a new page pushes in from the right and going back pops it off. A
 * tab switch, a sheet route and a search-only change don't animate.
 *
 * `isSheet` says whether a location is a sheet route, which slides up on its
 * own. Back is told apart from push by the history index the router keeps.
 */
export function pageTransitionTypes<L extends PageLocation>(
  { fromLocation, toLocation, pathChanged }: LocationChange<L>,
  isSheet: (location: L) => boolean,
): string[] | false {
  if (!fromLocation || !pathChanged) return false;
  const fromArea = destinationForPath(fromLocation.pathname)?.id;
  const toArea = destinationForPath(toLocation.pathname)?.id;
  if (fromArea !== toArea) return false;
  if (isSheet(fromLocation) || isSheet(toLocation)) return false;
  return toLocation.state[historyIndex] < fromLocation.state[historyIndex] ? ["pop"] : ["push"];
}
