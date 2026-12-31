import { createRoute } from "@tanstack/react-router";

import { SettingsScreen } from "@/screens/settings/pages";

import { rootRoute } from "./root";

const settingsRoute = createRoute({ getParentRoute: () => rootRoute, path: "settings" });

export const settingsTree = settingsRoute.addChildren([
  createRoute({ getParentRoute: () => settingsRoute, path: "/", component: SettingsScreen }),
]);
