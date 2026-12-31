import { createRoute, Outlet, redirect } from "@tanstack/react-router";

import { EventStatsScreen } from "@/screens/solve/pages";
import { lastUsedSessionId } from "@/screens/solve/sessions";
import {
  HistorySheet,
  InsightsSheet,
  SessionSettingsSheet,
  SolveDetailSheet,
} from "@/screens/solve/sheets";
import { SessionsOverTimer, TimerLayout } from "@/screens/solve/timer-routes";

import { rootRoute } from "./root";

const solveRoute = createRoute({ getParentRoute: () => rootRoute, path: "solve" });

/** /solve opens the last-used session's timer. */
export function lastUsedTimerRedirect() {
  return redirect({
    to: "/solve/$sessionId",
    params: { sessionId: lastUsedSessionId },
    replace: true,
  });
}

const solveIndexRoute = createRoute({
  getParentRoute: () => solveRoute,
  path: "/",
  beforeLoad: () => {
    throw lastUsedTimerRedirect();
  },
});

const sessionsRoute = createRoute({
  getParentRoute: () => solveRoute,
  path: "sessions",
  staticData: { screenAction: "widgets" },
  component: SessionsOverTimer,
});

const eventStatsRoute = createRoute({
  getParentRoute: () => solveRoute,
  path: "stats/$eventId",
  component: EventStatsScreen,
});

const sessionRoute = createRoute({
  getParentRoute: () => solveRoute,
  path: "$sessionId",
  component: Outlet,
});

/** A pathless layout: the timer, with its sheet routes (settings, solve detail, History, Insights) over it. */
const timerRoute = createRoute({
  getParentRoute: () => sessionRoute,
  id: "timer",
  staticData: { screenAction: "widgets" },
  component: TimerLayout,
});

const timerIndexRoute = createRoute({ getParentRoute: () => timerRoute, path: "/" });

const sessionSettingsRoute = createRoute({
  getParentRoute: () => timerRoute,
  path: "settings",
  component: SessionSettingsSheet,
});

const solveDetailRoute = createRoute({
  getParentRoute: () => timerRoute,
  path: "solves/$solveId",
  component: SolveDetailSheet,
});

const historyRoute = createRoute({
  getParentRoute: () => timerRoute,
  path: "history",
  component: HistorySheet,
});

const insightsRoute = createRoute({
  getParentRoute: () => timerRoute,
  path: "stats",
  component: InsightsSheet,
});

export const solveTree = solveRoute.addChildren([
  solveIndexRoute,
  sessionsRoute,
  eventStatsRoute,
  sessionRoute.addChildren([
    timerRoute.addChildren([
      timerIndexRoute,
      sessionSettingsRoute,
      solveDetailRoute,
      historyRoute,
      insightsRoute,
    ]),
  ]),
]);
