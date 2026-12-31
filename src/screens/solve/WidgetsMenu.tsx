import { Menu } from "@base-ui/react/menu";
import { useNavigate, useParams } from "@tanstack/react-router";
import { cn } from "cn";
import { LayoutGrid } from "lucide-react";
import { useRef } from "react";

import { MorphMenuPopup } from "@/components/navigation/MorphMenuPopup";
import { glassClass } from "@/components/navigation/styles";
import { Button } from "@/components/ui/button";
import { usePortalContainer } from "@/shell/app-context";

import { lastUsedSessionId } from "./sessions";
import { AveragesCard, TopFacePreview } from "./Widgets";

interface WidgetsMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const widgetItemClass =
  "rounded-[18px] outline-hidden focus-visible:outline-2 focus-visible:outline-ring data-highlighted:bg-foreground/5";

/**
 * Solve's round button: the widgets start closed and open
 * from this button the way the template's Create button opens its menu, the
 * button growing into the surface while the bar shrinks and blurs away.
 */
export function WidgetsMenu({ open, onOpenChange }: WidgetsMenuProps) {
  const container = usePortalContainer();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const sessionId = useParams({ strict: false }).sessionId ?? lastUsedSessionId;
  return (
    <Menu.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Menu.Trigger
        ref={triggerRef}
        render={
          <Button
            className={cn(
              "turnwise-widgets-button mobile-lab-glass size-15 rounded-full text-foreground [&_svg:not([class*='size-'])]:size-5.5",
              glassClass,
              "focus-outline-inset focus-visible:border-transparent focus-visible:ring-0",
              "transition-opacity duration-160 ease-[ease] hover:bg-popover/70 motion-reduce:duration-0 dark:hover:bg-popover/70",
              "group-data-[create-open=true]/chrome:pointer-events-none group-data-[create-open=true]/chrome:opacity-0",
            )}
            size="icon-lg"
            aria-label="Widgets"
          />
        }
      >
        <LayoutGrid aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal container={container}>
        <Menu.Positioner
          side="top"
          align="end"
          sideOffset={({ anchor }) => -anchor.height}
          className="turnwise-widgets-positioner z-30 [--morph-h:60px] [--morph-w:60px]"
        >
          <MorphMenuPopup
            open={open}
            source={triggerRef}
            corner="bottom-end"
            radius={24}
            className="turnwise-widgets"
            contentClassName="w-[18.5rem]"
            aria-label="Widgets"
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
            </div>
          </MorphMenuPopup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
