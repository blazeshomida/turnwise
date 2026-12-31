import { ChevronsUpDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Item, ItemTitle } from "@/components/ui/item";
import {
  appearanceLabels,
  isAppearance,
  useAppearance,
  usePortalContainer,
} from "@/shell/app-context";

/** Light, dark or the system setting, for this visit. */
export function DisplayRow() {
  const [appearance, setAppearance] = useAppearance();
  const container = usePortalContainer();
  return (
    <DropdownMenu>
      <Item
        render={<DropdownMenuTrigger />}
        className="turnwise-row"
        aria-label={`Display: ${appearanceLabels[appearance]}`}
      >
        <ItemTitle>Display</ItemTitle>
        <span className="flex-none text-muted-foreground">{appearanceLabels[appearance]}</span>
        <ChevronsUpDown aria-hidden="true" className="size-4 flex-none text-muted-foreground" />
      </Item>
      <DropdownMenuContent
        container={container}
        side="bottom"
        align="end"
        sideOffset={6}
        className="w-auto border border-border"
      >
        <DropdownMenuRadioGroup
          value={appearance}
          onValueChange={(value) => {
            if (isAppearance(value)) setAppearance(value);
          }}
        >
          {(["system", "light", "dark"] as const).map((value) => (
            <DropdownMenuRadioItem key={value} value={value} closeOnClick>
              {appearanceLabels[value]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
