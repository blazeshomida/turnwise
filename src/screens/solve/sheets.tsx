import { getRouteApi, useNavigate } from "@tanstack/react-router";

import { RowLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";

import { RouteSheet } from "./RouteSheet";
import { lastUsedSessionId, sampleSessions, sessionLabel } from "./sessions";

const sessionApi = getRouteApi("/solve/$sessionId");

function useBackToTimer(sessionId: string) {
  const navigate = useNavigate();
  return () => void navigate({ to: "/solve/$sessionId", params: { sessionId } });
}

/** /solve/sessions: every session, grouped by event, over the last-used timer. */
export function SessionsSheet() {
  const close = useBackToTimer(lastUsedSessionId);
  return (
    <RouteSheet title="Sessions" onClosed={close}>
      <Placeholder
        purpose="Sessions grouped by event, each with its solve count and current average. New sessions start from a template: Basic, Extra stats, Competition, or a copy of another session."
        actions={["Create a session", "Rename", "Archive", "Pin or unpin", "Open"]}
      >
        {sampleSessions.map((session) => (
          <RowLink
            key={session.id}
            to="/solve/$sessionId"
            params={{ sessionId: session.id }}
            description={session.pinned ? "Pinned" : undefined}
          >
            {sessionLabel(session.id)}
          </RowLink>
        ))}
      </Placeholder>
    </RouteSheet>
  );
}

/** /solve/$sessionId/settings: settings that belong to one session. */
export function SessionSettingsSheet() {
  const { sessionId } = sessionApi.useParams();
  const close = useBackToTimer(sessionId);
  return (
    <RouteSheet title="Session settings" onClosed={close}>
      <Placeholder
        purpose={`Settings for ${sessionLabel(sessionId)}: averages shown, extra stats, timer hold, inspection, penalties, icon and colour.`}
        actions={["Change a setting", "Pin the session", "Copy settings from another session"]}
      />
    </RouteSheet>
  );
}

/** /solve/$sessionId/solves/$solveId: one solve. */
export function SolveDetailSheet() {
  const { sessionId } = sessionApi.useParams();
  const close = useBackToTimer(sessionId);
  return (
    <RouteSheet title="Solve" onClosed={close}>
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
    </RouteSheet>
  );
}

/** /solve/$sessionId/history: the session's solves, newest first, as a sheet over the timer. */
export function HistorySheet() {
  const { sessionId } = sessionApi.useParams();
  const close = useBackToTimer(sessionId);
  return (
    <RouteSheet title="History" onClosed={close}>
      <Placeholder
        purpose={`Solves in ${sessionLabel(sessionId)}, newest first, with penalties and rolling averages. Later: favourites and search by note.`}
        actions={["Filter", "Select several", "Delete", "Open a solve"]}
      >
        <RowLink to="/solve/$sessionId/solves/$solveId" params={{ sessionId, solveId: "1" }}>
          A sample solve
        </RowLink>
      </Placeholder>
    </RouteSheet>
  );
}

/** /solve/$sessionId/stats: Insights for one session, as a sheet over the timer. */
export function InsightsSheet() {
  const { sessionId } = sessionApi.useParams();
  const close = useBackToTimer(sessionId);
  return (
    <RouteSheet title="Insights" onClosed={close}>
      <Placeholder
        purpose="Bests, averages, distribution and trend, with a window picker: lifetime, calendar period, rolling period or last N."
        actions={["Change the window", "Switch to the whole event", "Choose pinned stats"]}
      >
        <RowLink to="/solve/stats/$eventId" params={{ eventId: "3x3" }}>
          All 3x3 sessions
        </RowLink>
      </Placeholder>
    </RouteSheet>
  );
}
