import { getRouteApi } from "@tanstack/react-router";

import { BackLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";

const eventStatsApi = getRouteApi("/solve/stats/$eventId");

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
