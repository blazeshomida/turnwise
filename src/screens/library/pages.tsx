import { getRouteApi } from "@tanstack/react-router";

import { BackLink, RowLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";
import { useReturnClick } from "@/shell/use-return";

import { BrowseYoursSwitch } from "./BrowseYoursSwitch";
import { sampleCaseId, sampleRepertoireId } from "./samples";

const caseApi = getRouteApi("/library/cases/$caseId");
const repertoireApi = getRouteApi("/library/repertoires/$repertoireId");

/** /library/cases/$caseId: one case, seen through the set or repertoire it was opened from. */
export function CaseScreen() {
  const { caseId } = caseApi.useParams();
  const search = caseApi.useSearch();
  const context = search.repertoire
    ? `repertoire ${search.repertoire}`
    : search.set
      ? `set ${search.set}`
      : "no set or repertoire";
  return (
    <Screen title="Case" back={<BackLink to="/library" label="Library" />}>
      <Placeholder
        purpose={`Case ${caseId}, opened from ${context}: its visual, algorithms in your order and a status per algorithm. The primary shows only in a repertoire's context, since each repertoire picks its own primary.`}
        actions={[
          "Set status",
          "Add a custom algorithm",
          "Reorder or hide",
          "Set primary (in a repertoire)",
          "Practice this case",
          "Play in Reconstruction",
        ]}
      >
        <RowLink to="/train/practice/new" search={{ cases: caseId }}>
          Practice this case
        </RowLink>
        <RowLink to="/tools/reconstruct">Play in Reconstruction</RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /library/repertoires: Yours, grouped by event, active or inactive. */
export function RepertoiresScreen() {
  return (
    <Screen title="Library">
      <BrowseYoursSwitch />
      <Placeholder
        purpose="Your repertoires grouped by event, each marked active or inactive."
        actions={["Create", "Toggle active", "Open"]}
      >
        <RowLink to="/library/repertoires/new">New repertoire</RowLink>
        <RowLink
          to="/library/repertoires/$repertoireId"
          params={{ repertoireId: sampleRepertoireId }}
        >
          A sample repertoire
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /library/repertoires/new: name, event, blank or from a starter template. */
export function NewRepertoireScreen() {
  return (
    <Screen title="New repertoire" back={<BackLink to="/library/repertoires" label="Yours" />}>
      <Placeholder
        purpose="Name, event, and a blank start or a starter template such as Beginner CFOP (2-look OLL and PLL) or full CFOP. A repertoire exists before anything is added."
        actions={["Create"]}
      />
    </Screen>
  );
}

/** /library/repertoires/$repertoireId: one repertoire. */
export function RepertoireScreen() {
  const { repertoireId } = repertoireApi.useParams();
  return (
    <Screen title="Repertoire" back={<BackLink to="/library/repertoires" label="Yours" />}>
      <Placeholder
        purpose="Included sets, readiness (primary learned) and coverage, and the case grid seen through this repertoire."
        actions={["Add sets", "Set primaries", "Practice", "Toggle active", "Duplicate"]}
      >
        <RowLink to="/train/practice/new" search={{ repertoire: repertoireId }}>
          Practice this repertoire
        </RowLink>
        <RowLink
          to="/library/cases/$caseId"
          params={{ caseId: sampleCaseId }}
          search={{ repertoire: repertoireId }}
        >
          A sample case
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /library/search: search algorithms and cases. Back returns to the Library screen it opened from. */
export function LibrarySearchScreen() {
  const onBack = useReturnClick();
  return (
    <Screen title="Search" back={<BackLink to="/library" label="Library" onClick={onBack} />}>
      <Placeholder
        purpose="Algorithm and case search, with recent searches and each result's learning status."
        actions={["Search by name or notation", "Open a case", "Clear recent searches"]}
      />
    </Screen>
  );
}
