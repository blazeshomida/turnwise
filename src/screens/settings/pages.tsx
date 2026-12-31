import { cn } from "cn";

import { sectionLabelClass } from "@/components/navigation/styles";
import { ItemGroup } from "@/components/ui/item";
import { CustomizeTabs } from "@/shell/CustomizeNavigation";
import { BackLink, RowLink } from "@/shell/links";
import { Screen } from "@/shell/Screen";
import { useReturnClick } from "@/shell/use-return";

import { DisplayRow } from "./DisplayRow";

/**
 * /settings: app-wide preferences, opened from the top right of each tab's
 * first screen. Back returns to that screen, or to Solve on a direct visit.
 */
export function SettingsScreen() {
  const onBack = useReturnClick();
  return (
    <Screen
      title="Settings"
      back={<BackLink to="/solve" label="previous screen" onClick={onBack} />}
    >
      <div className="grid gap-4 pt-4">
        <ItemGroup render={<div />}>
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
