import { BackLink, RowLink } from "@/shell/links";
import { Placeholder } from "@/shell/Placeholder";
import { Screen } from "@/shell/Screen";
import { SettingsLink } from "@/shell/SettingsLink";

const keepsNothing = "Tools keep nothing: leaving clears it, and any state lives in the link.";

/** /tools: the tools, one line each. Tools pins to the tab bar only as a whole. */
export function ToolsScreen() {
  return (
    <Screen title="Tools" actions={<SettingsLink />}>
      <Placeholder purpose={`A short list of tools. ${keepsNothing}`} actions={["Open a tool"]}>
        <RowLink to="/tools/timer" description="No scramble, nothing saved">
          Plain timer
        </RowLink>
        <RowLink to="/tools/scrambles" description="A numbered batch at once">
          Scramble batch
        </RowLink>
        <RowLink to="/tools/reconstruct" description="Playback and media export">
          Reconstruction
        </RowLink>
        <RowLink to="/tools/visualize" description="May fold into Reconstruction">
          Visualizer
        </RowLink>
      </Placeholder>
    </Screen>
  );
}

const back = <BackLink to="/tools" label="Tools" />;

export function PlainTimerScreen() {
  return (
    <Screen title="Plain timer" back={back}>
      <Placeholder
        purpose={`A timer with no scramble. ${keepsNothing} A quiet hint points to Solve for times worth keeping.`}
        actions={["Start and stop", "Reset"]}
      >
        <RowLink to="/solve">Go to Solve</RowLink>
      </Placeholder>
    </Screen>
  );
}

export function ScrambleBatchScreen() {
  return (
    <Screen title="Scramble batch" back={back}>
      <Placeholder
        purpose={`Event, count, and a numbered list of scrambles generated at once. ${keepsNothing}`}
        actions={["Generate", "Copy all", "Share as text or link"]}
      />
    </Screen>
  );
}

export function ReconstructionScreen() {
  return (
    <Screen title="Reconstruction" back={back}>
      <Placeholder
        purpose={`A scramble and solution editor with playback and move count. ${keepsNothing}`}
        actions={["Play", "Step", "Edit moves", "Export an image, GIF or video", "Share a link"]}
      />
    </Screen>
  );
}

export function VisualizerScreen() {
  return (
    <Screen title="Visualizer" back={back}>
      <Placeholder
        purpose={`Puzzle state from a move sequence; may fold into Reconstruction. ${keepsNothing}`}
        actions={["Enter moves", "Play"]}
      />
    </Screen>
  );
}
