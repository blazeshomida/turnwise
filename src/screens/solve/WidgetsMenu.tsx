import { Menu } from "@base-ui/react/menu";
import { useNavigate, useParams } from "@tanstack/react-router";
import { LayoutGrid } from "lucide-react";
import { useRef } from "react";

import { MorphMenuPopup } from "@/components/navigation/MorphMenuPopup";
import { roundActionClass } from "@/components/navigation/styles";
import type { ScreenActionControl } from "@/components/navigation/TabBar";
import { Button } from "@/components/ui/button";
import { usePortalContainer } from "@/shell/app-context";

import { lastUsedSessionId } from "./sessions";
import { AveragesCard, PlaceholderWidget, TopFacePreview } from "./Widgets";

const widgetItemClass =
  "rounded-[18px] outline-hidden focus-visible:outline-2 focus-visible:outline-ring data-highlighted:bg-foreground/5";

/**
 * Solve's round button opens the widgets as a full-width menu: it grows out of
 * the whole bottom chrome the way More grows out of the bar, with the widgets
 * in a 2x2 grid. It starts closed.
 */
export function WidgetsMenu({ open, onOpenChange, chrome }: ScreenActionControl) {
  const container = usePortalContainer();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const sessionId = useParams({ strict: false }).sessionId ?? lastUsedSessionId;
  return (
    <Menu.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Menu.Trigger
        ref={triggerRef}
        render={<Button className={roundActionClass} size="icon-lg" aria-label="Widgets" />}
      >
        <LayoutGrid aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal container={container}>
        {/* A negative offset lays the menu over the chrome, anchored at its bottom centre. */}
        <Menu.Positioner
          anchor={chrome}
          side="top"
          align="center"
          sideOffset={({ anchor }) => -anchor.height}
          className="z-30 [--morph-h:var(--anchor-height,60px)] [--morph-w:var(--anchor-width,366px)]"
        >
          <MorphMenuPopup
            open={open}
            source={chrome}
            corner="bottom-center"
            radius={32}
            className="shadow-[0_8px_24px_rgb(0_0_0/12%)]"
            contentClassName="w-(--anchor-width) p-2.5"
            aria-label="Widgets"
            finalFocus={triggerRef}
          >
            <div data-morph-rows="" className="grid grid-cols-2 gap-2">
              <Menu.Item className={widgetItemClass} aria-label="Puzzle preview">
                <TopFacePreview />
              </Menu.Item>
              <Menu.Item
                className={widgetItemClass}
                aria-label="Averages, opens Insights"
                onClick={() => {
                  void navigate({ to: "/solve/$sessionId/stats", params: { sessionId } });
                }}
              >
                <AveragesCard />
              </Menu.Item>
              <Menu.Item className={widgetItemClass} aria-label="Sub-X streak, placeholder">
                <PlaceholderWidget title="Sub-X streak" />
              </Menu.Item>
              <Menu.Item className={widgetItemClass} aria-label="Daily goal, placeholder">
                <PlaceholderWidget title="Daily goal" />
              </Menu.Item>
            </div>
          </MorphMenuPopup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
