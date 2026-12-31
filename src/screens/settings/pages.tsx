import { cn } from "cn";

import { sectionLabelClass } from "@/components/navigation/styles";
import { ItemGroup } from "@/components/ui/item";
import { CustomizeTabs } from "@/shell/CustomizeNavigation";
import { BackLink, RowLink } from "@/shell/links";
import { Screen } from "@/shell/Screen";

import { DisplayRow } from "./DisplayRow";

/** /settings: app-wide preferences; per-session settings open from the timer. */
export function SettingsScreen() {
  return (
    <Screen title="Settings">
      <div className="grid gap-4 pt-4">
        <ItemGroup render={<div />} className="turnwise-group">
          <DisplayRow />
          <RowLink to="/settings/tabs">Customize tabs</RowLink>
        </ItemGroup>
        <h2 className={cn("mt-2", sectionLabelClass)}>Planned</h2>
        <p className="px-3 text-sm text-muted-foreground">
          Placeholder: timer preferences (inspection, hold time), events and puzzles shown, pinned
          stats, and data export and sync.
        </p>
      </div>
    </Screen>
  );
}

/** /settings/tabs: the template's tab editor. */
export function CustomizeTabsScreen() {
  return (
    <Screen title="Customize tabs" back={<BackLink to="/settings" label="Settings" />}>
      <CustomizeTabs />
    </Screen>
  );
}
