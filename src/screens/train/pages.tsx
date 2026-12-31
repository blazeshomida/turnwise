import { getRouteApi } from "@tanstack/react-router";

import { BackLink, RowLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";
import { SettingsLink } from "@/shell/SettingsLink";

const practiceSetupApi = getRouteApi("/train/practice/new");
const runApi = getRouteApi("/train/session/$trainingId");

/** Plain words for the carried selection, or undefined when nothing was carried in. */
function describePracticeSearch({
  set,
  cases,
  repertoire,
}: {
  set?: string | undefined;
  cases?: string | undefined;
  repertoire?: string | undefined;
}) {
  const parts = [
    set ? `set ${set}` : undefined,
    cases ? `cases ${cases}` : undefined,
    repertoire ? `repertoire ${repertoire}` : undefined,
  ].filter((part) => part !== undefined);
  return parts.length > 0 ? parts.join(",") : undefined;
}

const sampleTrainingId = "sample";
const sampleTrainerId = "pll-recognition";

/** /train: resume, repeat, start. */
export function TrainHomeScreen() {
  return (
    <Screen title="Train" actions={<SettingsLink />}>
      <Placeholder
        purpose="An unfinished training session to resume (runs stay resumable until ended), recent sessions to repeat, and entries to case practice and trainers."
        actions={["Resume", "Repeat the last setup", "Start case practice", "Open a trainer"]}
      >
        <RowLink to="/train/session/$trainingId" params={{ trainingId: sampleTrainingId }}>
          Resume a practice run
        </RowLink>
        <RowLink to="/train/practice/new">Start case practice</RowLink>
        <RowLink to="/train/trainers">Trainers</RowLink>
        <RowLink to="/train/history">Training history</RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /train/practice/new: case practice setup, filled in by the link that opened it. */
export function PracticeSetupScreen() {
  const carried = describePracticeSearch(practiceSetupApi.useSearch());
  return (
    <Screen title="Practice setup" back={<BackLink to="/train" label="Train" />}>
      <Placeholder
        purpose={`Set, chosen cases and status filter (carried in from Library), sampling mode, timing on or off, algorithm shown or hidden, and an optional goal. Carried in: ${carried ?? "nothing"}.`}
        actions={["Change the cases (opens Library's case picker)", "Adjust options", "Start"]}
      >
        <RowLink to="/train/session/$trainingId" params={{ trainingId: sampleTrainingId }}>
          Start
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /train/session/$trainingId: any running training session, full screen. */
export function PracticeRunScreen() {
  const { trainingId } = runApi.useParams();
  return (
    <Screen title="Practice run" back={<BackLink to="/train" label="Train" />}>
      <Placeholder
        purpose="Full screen with the tab bar hidden: the case to set up, the timer, an optional algorithm reveal and progress toward the goal. Leaving keeps it resumable from Train home."
        actions={["Next", "Reveal the algorithm", "Mark a miss", "End"]}
      >
        <RowLink to="/train/session/$trainingId/summary" params={{ trainingId }}>
          End and see results
        </RowLink>
        <RowLink to="/library/cases/$caseId" params={{ caseId: "pll-t" }}>
          Open the current case
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /train/session/$trainingId/summary: the session's results. */
export function ResultsScreen() {
  return (
    <Screen title="Results" back={<BackLink to="/train" label="Train" />}>
      <Placeholder
        purpose="Attempts by case, the slowest and missed cases, and coverage of the selection."
        actions={["Practice weak cases again", "Save as preset (later)", "Done"]}
      >
        <RowLink to="/train/practice/new" search={{ cases: "weak" }}>
          Practice weak cases
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /train/trainers: the specialized trainer catalog. */
export function TrainersScreen() {
  return (
    <Screen title="Trainers" back={<BackLink to="/train" label="Train" />}>
      <Placeholder
        purpose="Specialized trainers by puzzle; each has its own setup screen."
        actions={["Open a trainer"]}
      >
        <RowLink to="/train/trainers/$trainerId" params={{ trainerId: sampleTrainerId }}>
          A sample trainer
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /train/trainers/$trainerId: one trainer's setup. */
export function TrainerScreen() {
  return (
    <Screen title="Trainer" back={<BackLink to="/train/trainers" label="Trainers" />}>
      <Placeholder
        purpose="One trainer's setup. Every trainer runs on the shared run route, so resume, history and results work the same."
        actions={["Configure", "Start"]}
      >
        <RowLink to="/train/session/$trainingId" params={{ trainingId: sampleTrainingId }}>
          Start
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

/** /train/history: past training sessions. */
export function TrainingHistoryScreen() {
  return (
    <Screen title="Training history" back={<BackLink to="/train" label="Train" />}>
      <Placeholder
        purpose="Past sessions with trainer, date and headline result."
        actions={["Open a summary", "Repeat its setup"]}
      >
        <RowLink to="/train/session/$trainingId/summary" params={{ trainingId: sampleTrainingId }}>
          A sample summary
        </RowLink>
      </Placeholder>
    </Screen>
  );
}
