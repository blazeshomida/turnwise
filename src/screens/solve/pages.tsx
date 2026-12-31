import { getRouteApi } from "@tanstack/react-router";

import { BackLink, RowLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";

import { sessionLabel } from "./sessions";

const sessionApi = getRouteApi("/solve/$sessionId");
const eventStatsApi = getRouteApi("/solve/stats/$eventId");

/** /solve/$sessionId/history: the session's solves, newest first. */
export function HistoryScreen() {
  const { sessionId } = sessionApi.useParams();
  return (
    <Screen
      title="History"
      back={<BackLink to="/solve/$sessionId" params={{ sessionId }} label="Timer" />}
    >
      <Placeholder
        purpose={`Solves in ${sessionLabel(sessionId)}, newest first, with penalties and rolling averages. Later: favourites and search by note.`}
        actions={["Filter", "Select several", "Delete", "Open a solve"]}
      >
        <RowLink to="/solve/$sessionId/solves/$solveId" params={{ sessionId, solveId: "1" }}>
          A sample solve
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /solve/$sessionId/stats: Insights for one session. */
export function SessionStatsScreen() {
  const { sessionId } = sessionApi.useParams();
  return (
    <Screen
      title="Insights"
      back={<BackLink to="/solve/$sessionId" params={{ sessionId }} label="Timer" />}
    >
      <Placeholder
        purpose="Bests, averages, distribution and trend, with a window picker: lifetime, calendar period, rolling period or last N."
        actions={["Change the window", "Switch to the whole event", "Choose pinned stats"]}
      >
        <RowLink to="/solve/stats/$eventId" params={{ eventId: "3x3" }}>
          All 3x3 sessions
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /solve/stats/$eventId: Insights across every session of one event. */
export function EventStatsScreen() {
  const { eventId } = eventStatsApi.useParams();
  return (
    <Screen title={`${eventId} insights`} back={<BackLink to="/solve" label="Timer" />}>
      <Placeholder
        purpose={`The same stats as a session's Insights, across every ${eventId} session.`}
        actions={["Change the window", "Choose pinned stats"]}
      />
    </Screen>
  );
}
