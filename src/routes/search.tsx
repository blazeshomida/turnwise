import { createRoute } from "@tanstack/react-router";

import { SearchScreen } from "@/screens/search/pages";

import { rootRoute } from "./root";

/** The Search tab: one landing page for the whole app. */
export const searchTree = createRoute({
  getParentRoute: () => rootRoute,
  path: "search",
  component: SearchScreen,
});
