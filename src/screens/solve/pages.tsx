import { getRouteApi } from "@tanstack/react-router";

import { BackLink, RowLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";
import { useReturnClick } from "@/shell/use-return";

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

/** /solve/$sessionId/history/search: search the session's solves. Back returns to History. */
export function HistorySearchScreen() {
  const { sessionId } = sessionApi.useParams();
  const onBack = useReturnClick();
  return (
    <Screen
      title="Search history"
      back={
        <BackLink
          to="/solve/$sessionId/history"
          params={{ sessionId }}
          label="History"
          onClick={onBack}
        />
      }
    >
      <Placeholder
        purpose={`Search the solves in ${sessionLabel(sessionId)} by time, date, scramble or note.`}
        actions={["Search", "Open a solve", "Clear the search"]}
      />
    </Screen>
  );
}

/**
 * /solve/$sessionId/solves/$solveId: one solve, as a page. Back returns to the
 * list it opened from (usually History), or to History on a direct visit.
 */
export function SolveDetailScreen() {
  const { sessionId } = sessionApi.useParams();
  const onBack = useReturnClick();
  return (
    <Screen
      title="Solve"
      back={
        <BackLink
          to="/solve/$sessionId/history"
          params={{ sessionId }}
          label="History"
          onClick={onBack}
        />
      }
    >
      <Placeholder
        purpose="Time, scramble and its visual, penalty, timestamp and notes; later the reconstruction and phase splits."
        actions={[
          "Change the penalty",
          "Add a note",
          "Delete",
          "Open the scramble in Reconstruction",
        ]}
      >
        <RowLink to="/tools/reconstruct">Open in Reconstruction</RowLink>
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
