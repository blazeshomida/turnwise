/** Sample sessions for the placeholder shell; real sessions come with the data model. */
export interface SessionSummary {
  id: string;
  event: string;
  name: string;
  pinned: boolean;
}

export const sampleSessions = [
  { id: "3x3-main", event: "3x3", name: "Main", pinned: true },
  { id: "3x3-one-handed", event: "3x3", name: "One-handed", pinned: true },
  { id: "3x3-practice", event: "3x3", name: "Practice", pinned: false },
] as const satisfies readonly SessionSummary[];

/** Solve opens on the last-used session's timer; a fixed one for now. */
export const lastUsedSessionId = "3x3-main";

/** A session's name, or a plain stand-in for an id the samples don't know. */
export function sessionLabel(id: string) {
  const session = sampleSessions.find((item) => item.id === id);
  return session ? `${session.event} · ${session.name}` : "Session";
}

export const pinnedSessions = sampleSessions.filter((session) => session.pinned);
