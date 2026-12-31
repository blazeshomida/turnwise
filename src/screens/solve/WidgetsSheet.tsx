import type { Drawer } from "@base-ui/react/drawer";

import { Link, useParams } from "@tanstack/react-router";
import { cn } from "cn";
import { LayoutGrid } from "lucide-react";
import { useRef, useState } from "react";

import { NavigationSheet } from "@/components/navigation/NavigationSheet";
import { glassClass } from "@/components/navigation/styles";
import { usePortalContainer } from "@/shell/app-context";

import { lastUsedSessionId } from "./sessions";
import { AveragesCard, PlaceholderWidget, TopFacePreview } from "./Widgets";

/** Widgets open just tall enough for the four tiles and drag up to full. */
const widgetSnapPoints: Drawer.Root.SnapPoint[] = [1];

/**
 * Solve's Widgets: a toolbar button top right that opens the widgets in a
 * sheet that fits them, and drags up to full height. Apple keeps the tab bar for moving between areas and menus
 * for short lists of commands, so cards of content belong in a sheet.
 */
export function WidgetsSheet() {
  const container = usePortalContainer();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const sessionId = useParams({ strict: false }).sessionId ?? lastUsedSessionId;
  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={cn(
          "relative flex size-11 flex-none items-center justify-center rounded-full text-foreground",
          glassClass,
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
        )}
        aria-label="Widgets"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <LayoutGrid aria-hidden="true" className="size-5" />
      </button>
      <NavigationSheet
        container={container}
        open={open}
        onOpenChange={setOpen}
        finalFocus={triggerRef}
        variant="full"
        snapPoints={widgetSnapPoints}
        fitContent
        title="Widgets"
        description="Widgets for this session"
      >
        <div className="grid grid-cols-2 gap-2">
          <TopFacePreview />
          <Link
            to="/solve/$sessionId/stats"
            params={{ sessionId }}
            className="rounded-[18px] focus-visible:outline-2 focus-visible:outline-ring"
            aria-label="Averages, opens Insights"
          >
            <AveragesCard />
          </Link>
          <PlaceholderWidget title="Sub-X streak" />
          <PlaceholderWidget title="Daily goal" />
        </div>
      </NavigationSheet>
    </>
  );
}
