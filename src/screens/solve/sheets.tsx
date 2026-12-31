import { getRouteApi, useCanGoBack, useNavigate, useRouter } from "@tanstack/react-router";

import { RowLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";

import { RouteSheet } from "./RouteSheet";
import { lastUsedSessionId, sampleSessions, sessionLabel } from "./sessions";

const sessionApi = getRouteApi("/solve/$sessionId");

function useBackToTimer(sessionId: string) {
  const navigate = useNavigate();
  return () => void navigate({ to: "/solve/$sessionId", params: { sessionId } });
}

/**
 * A solve can open from the timer or from History, so closing it goes back to
 * where it opened. Opened from a link with nowhere to go back to, it closes to the timer.
 */
function useBackFromSolve(sessionId: string) {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  const toTimer = useBackToTimer(sessionId);
  return () => (canGoBack ? router.history.back() : toTimer());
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
  const close = useBackFromSolve(sessionId);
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
