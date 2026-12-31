import { createRoute } from "@tanstack/react-router";

import { CustomizeTabsScreen, SettingsScreen } from "@/screens/settings/pages";

import { rootRoute } from "./root";

const settingsRoute = createRoute({ getParentRoute: () => rootRoute, path: "settings" });

export const settingsTree = settingsRoute.addChildren([
  createRoute({ getParentRoute: () => settingsRoute, path: "/", component: SettingsScreen }),
  createRoute({
    getParentRoute: () => settingsRoute,
    path: "tabs",
    component: CustomizeTabsScreen,
  }),
]);
