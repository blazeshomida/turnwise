import { getRouteApi } from "@tanstack/react-router";

import { BackLink, RowLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";
import { SettingsLink } from "@/shell/SettingsLink";

import { BrowseYoursSwitch } from "./BrowseYoursSwitch";
import { sampleCaseId, samplePuzzleId, sampleSets } from "./samples";

const puzzleApi = getRouteApi("/library/puzzles/$puzzleId");
const setApi = getRouteApi("/library/sets/$setId");

/** /library: the catalog first, with a shelf for the user's repertoires. */
export function CatalogScreen() {
  return (
    <Screen title="Library" actions={<SettingsLink />}>
      <BrowseYoursSwitch />
      <Placeholder
        purpose="Puzzle picker, sets for that puzzle, search, and a shelf with your repertoires and My algorithms."
        actions={["Search", "Open a set", "Open a repertoire"]}
      >
        <RowLink to="/library/puzzles/$puzzleId" params={{ puzzleId: samplePuzzleId }}>
          3x3
        </RowLink>
        {sampleSets.map((set) => (
          <RowLink key={set.id} to="/library/sets/$setId" params={{ setId: set.id }}>
            {set.label}
          </RowLink>
        ))}
        <RowLink to="/library/my-algorithms">My algorithms</RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /library/puzzles/$puzzleId: every algorithm set for one puzzle. */
export function PuzzleScreen() {
  const { puzzleId } = puzzleApi.useParams();
  return (
    <Screen title={puzzleId} back={<BackLink to="/library" label="Library" />}>
      <Placeholder
        purpose={`All algorithm sets for ${puzzleId}, with coverage per set.`}
        actions={["Open a set"]}
      >
        {sampleSets.map((set) => (
          <RowLink key={set.id} to="/library/sets/$setId" params={{ setId: set.id }}>
            {set.label}
          </RowLink>
        ))}
      </Placeholder>
    </Screen>
  );
}

/** /library/sets/$setId: subsets, case grid and coverage. */
export function SetScreen() {
  const { setId } = setApi.useParams();
  return (
    <Screen title={setId.toUpperCase()} back={<BackLink to="/library" label="Library" />}>
      <Placeholder
        purpose="Subsets and group chips, a case grid with thumbnails and status dots, a coverage bar split by group, and a status filter."
        actions={[
          "Practice the set or a selection",
          "Add the set or a subset to a repertoire",
          "Select cases",
        ]}
      >
        <RowLink to="/train/practice/new" search={{ set: setId }}>
          Practice this set
        </RowLink>
        <RowLink
          to="/library/cases/$caseId"
          params={{ caseId: sampleCaseId }}
          search={{ set: setId }}
        >
          A sample case
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /library/my-algorithms: every algorithm with a status. */
export function MyAlgorithmsScreen() {
  return (
    <Screen title="My algorithms" back={<BackLink to="/library" label="Library" />}>
      <Placeholder
        purpose="Every algorithm you've given a status, grouped by puzzle and set."
        actions={["Filter by status", "Open a case"]}
      >
        <RowLink to="/library/cases/$caseId" params={{ caseId: sampleCaseId }}>
          A sample case
        </RowLink>
      </Placeholder>
    </Screen>
  );
}
