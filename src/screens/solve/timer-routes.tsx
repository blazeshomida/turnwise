import { getRouteApi, Outlet } from "@tanstack/react-router";

import { lastUsedSessionId } from "./sessions";
import { SessionsSheet } from "./sheets";
import { TimerScreen } from "./TimerScreen";

const sessionApi = getRouteApi("/solve/$sessionId");

/** The timer stays under its sheet routes: session settings and solve detail. */
export function TimerLayout() {
  const { sessionId } = sessionApi.useParams();
  return (
    <TimerScreen sessionId={sessionId}>
      <Outlet />
    </TimerScreen>
  );
}

/** Sessions open as a full-screen sheet over the last-used session's timer. */
export function SessionsOverTimer() {
  return (
    <TimerScreen sessionId={lastUsedSessionId}>
      <SessionsSheet />
    </TimerScreen>
  );
}
