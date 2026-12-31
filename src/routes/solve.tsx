import { createRoute, Outlet, redirect } from "@tanstack/react-router";

import {
  EventStatsScreen,
  HistoryScreen,
  HistorySearchScreen,
  SessionStatsScreen,
  SolveDetailScreen,
} from "@/screens/solve/pages";
import { lastUsedSessionId } from "@/screens/solve/sessions";
import { SessionSettingsSheet } from "@/screens/solve/sheets";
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

/** A pathless layout: the timer, with its sheet routes rendered over it. */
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
  getParentRoute: () => sessionRoute,
  path: "solves/$solveId",
  component: SolveDetailScreen,
});

const historyRoute = createRoute({ getParentRoute: () => sessionRoute, path: "history" });

const historyIndexRoute = createRoute({
  getParentRoute: () => historyRoute,
  path: "/",
  staticData: { screenAction: "history-search" },
  component: HistoryScreen,
});

const historySearchRoute = createRoute({
  getParentRoute: () => historyRoute,
  path: "search",
  component: HistorySearchScreen,
});

const sessionStatsRoute = createRoute({
  getParentRoute: () => sessionRoute,
  path: "stats",
  component: SessionStatsScreen,
});

export const solveTree = solveRoute.addChildren([
  solveIndexRoute,
  sessionsRoute,
  eventStatsRoute,
  sessionRoute.addChildren([
    timerRoute.addChildren([timerIndexRoute, sessionSettingsRoute]),
    historyRoute.addChildren([historyIndexRoute, historySearchRoute]),
    solveDetailRoute,
    sessionStatsRoute,
  ]),
]);
