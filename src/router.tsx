import type { ParsedLocation } from "@tanstack/react-router";

import { createRoute, createRouter, redirect } from "@tanstack/react-router";

import { routerBasepath } from "./app-path";
import { libraryTree } from "./routes/library";
import { rootRoute } from "./routes/root";
import { settingsTree } from "./routes/settings";
import { solveTree } from "./routes/solve";
import { toolsTree } from "./routes/tools";
import { trainTree } from "./routes/train";
import { pageTransitionTypes } from "./shell/page-transition";

/**
 * / opens Solve on first launch, then the last area used.
 * Remembering the last area comes later; for now it always opens Solve.
 */
export function homeRedirect() {
  return redirect({ to: "/solve", replace: true });
}

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw homeRedirect();
  },
});

export const routeTree = rootRoute.addChildren([
  homeRoute,
  solveTree,
  trainTree,
  libraryTree,
  toolsTree,
  settingsTree,
]);

export const router = createRouter({
  routeTree,
  basepath: routerBasepath,
  defaultViewTransition: { types: (change) => pageTransitionTypes(change, isSheetLocation) },
});

/** Whether a location opens a sheet route, which animates itself. */
function isSheetLocation(location: ParsedLocation): boolean {
  return router.matchRoutes(location).some((match) => match.staticData.sheet === true);
}

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
  /** Route-level facts the app shell reads from the matched routes. */
  interface StaticDataRouteOption {
    /** A full-screen run (practice or trainer): the tab bar steps aside. */
    fullscreen?: boolean;
    /** A sheet route: it slides up on its own, so no page transition runs. */
    sheet?: boolean;
    /**
     * The round button beside the tab bar: Widgets on the Solve timer, Search on
     * Library and History (each opens its own search page), or none to clear a
     * parent's button, as on the search pages themselves.
     */
    screenAction?: "widgets" | "library-search" | "history-search" | "none";
  }
}
