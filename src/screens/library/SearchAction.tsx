import { Search } from "lucide-react";
import { useRef } from "react";

import { NavigationSheet } from "@/components/navigation/NavigationSheet";
import { roundActionClass } from "@/components/navigation/styles";
import type { ScreenActionControl } from "@/components/navigation/TabBar";
import { Button } from "@/components/ui/button";
import { usePortalContainer } from "@/shell/app-context";
import { Placeholder } from "@/shell/Placeholder";

/** Library's round button: search for algorithms and cases, in a full-screen sheet. */
export function SearchAction({ open, onOpenChange }: ScreenActionControl) {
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
        description="Search algorithms and cases"
      >
        <Placeholder
          purpose="Algorithm and case search, with recent searches and each result's learning status."
          actions={["Search by name or notation", "Open a case", "Clear recent searches"]}
        />
      </NavigationSheet>
    </>
  );
}
