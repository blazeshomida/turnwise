import { createRoute } from "@tanstack/react-router";

import {
  PlainTimerScreen,
  ReconstructionScreen,
  ScrambleBatchScreen,
  ToolsScreen,
  VisualizerScreen,
} from "@/screens/tools/pages";

import { rootRoute } from "./root";

const toolsRoute = createRoute({ getParentRoute: () => rootRoute, path: "tools" });

export const toolsTree = toolsRoute.addChildren([
  createRoute({ getParentRoute: () => toolsRoute, path: "/", component: ToolsScreen }),
  createRoute({ getParentRoute: () => toolsRoute, path: "timer", component: PlainTimerScreen }),
  createRoute({
    getParentRoute: () => toolsRoute,
    path: "scrambles",
    component: ScrambleBatchScreen,
  }),
  createRoute({
    getParentRoute: () => toolsRoute,
    path: "reconstruct",
    component: ReconstructionScreen,
  }),
  createRoute({ getParentRoute: () => toolsRoute, path: "visualize", component: VisualizerScreen }),
]);
