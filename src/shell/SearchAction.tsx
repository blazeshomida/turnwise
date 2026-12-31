import { Search } from "lucide-react";
import { useRef } from "react";

import { NavigationSheet } from "@/components/navigation/NavigationSheet";
import { roundActionClass } from "@/components/navigation/styles";
import type { ScreenActionControl } from "@/components/navigation/TabBar";
import { Button } from "@/components/ui/button";
import { usePortalContainer } from "@/shell/app-context";

import { Placeholder } from "./Placeholder";

/** What one screen's search looks for, set on its route's static data. */
export interface SearchScope {
  /** Read out with the sheet's title, such as "Search algorithms and cases". */
  description: string;
  purpose: string;
  actions: readonly string[];
}

interface SearchActionProps extends ScreenActionControl {
  scope: SearchScope;
}

/** A screen's round Search button, opening a full-screen search sheet for that screen's scope. */
export function SearchAction({ open, onOpenChange, scope }: SearchActionProps) {
  const container = usePortalContainer();
  const triggerRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={triggerRef}
        className={roundActionClass}
        size="icon-lg"
        aria-label="Search"
        aria-haspopup="dialog"
        onClick={() => onOpenChange(true)}
      >
        <Search aria-hidden="true" />
      </Button>
      <NavigationSheet
        container={container}
        open={open}
        onOpenChange={onOpenChange}
        finalFocus={triggerRef}
        variant="full"
        title="Search"
        description={scope.description}
      >
        <Placeholder purpose={scope.purpose} actions={scope.actions} />
      </NavigationSheet>
    </>
  );
}
