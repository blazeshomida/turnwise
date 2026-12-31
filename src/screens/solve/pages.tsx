import { getRouteApi } from "@tanstack/react-router";

import { BackLink, RowLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";
import { SearchField } from "@/shell/SearchField";
import { useReturnClick } from "@/shell/use-return";

import { sessionLabel } from "./sessions";

const sessionApi = getRouteApi("/solve/$sessionId");

/** /solve/$sessionId/history: the session's solves, newest first. */
export function HistoryScreen() {
  const { sessionId } = sessionApi.useParams();
  return (
    <Screen
      title="History"
      back={<BackLink to="/solve/$sessionId" params={{ sessionId }} label="Timer" />}
    >
      <div className="pt-3">
        <SearchField label="Search solves" placeholder="Time, date, scramble or note" />
      </div>
      <Placeholder
        purpose={`Solves in ${sessionLabel(sessionId)}, newest first, with penalties and rolling averages. Later: favourites.`}
        actions={["Filter", "Select several", "Delete", "Open a solve"]}
      >
        <RowLink to="/solve/$sessionId/solves/$solveId" params={{ sessionId, solveId: "1" }}>
          A sample solve
        </RowLink>
      </Placeholder>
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
        purpose={`Bests, averages, distribution and trend for ${sessionLabel(sessionId)} only, with a window picker: all time (the session's lifetime), calendar period, rolling period or last N.`}
        actions={["Change the window", "Choose pinned stats"]}
      />
    </Screen>
  );
}
