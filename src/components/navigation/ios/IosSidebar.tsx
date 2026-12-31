import type { NavigationDestination, RenderNavigationLink } from "../destination";

import { cn } from "cn";
import { PanelLeftClose } from "lucide-react";
import { Fragment } from "react";

import { Button } from "@/components/ui/button";

import { glassClass } from "../styles";

interface IosSidebarProps<D extends NavigationDestination> {
  title: string;
  destinations: readonly D[];
  activeId: string | undefined;
  renderLink: RenderNavigationLink<D>;
  /** Turns the sidebar back into the tab bar. */
  onHide: () => void;
}

const rowClass = cn(
  "flex min-h-11 items-center gap-3 rounded-full px-3 text-[15px] font-medium text-foreground no-underline",
  "hover:bg-foreground/5 data-[selected=true]:bg-foreground/8 data-[selected=true]:text-blue-500",
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
);

/**
 * The tab bar as an iPad sidebar: a floating glass panel on the leading edge
 * that lists the same destinations, with a button to return to the tab bar.
 */
export function IosSidebar<D extends NavigationDestination>({
  title,
  destinations,
  activeId,
  renderLink,
  onHide,
}: IosSidebarProps<D>) {
  return (
    <nav
      aria-label="Sidebar"
      className={cn(
        "fixed top-3 bottom-3 left-[max(12px,env(safe-area-inset-left,0px))] z-20 flex w-64 flex-col gap-1 rounded-[28px] p-2",
        glassClass,
      )}
    >
      <div className="flex items-center justify-between ps-3 pb-2">
        <span className="text-lg font-semibold">{title}</span>
        <Button
          variant="ghost"
          size="icon-lg"
          className="touch-target-44 rounded-full"
          aria-label="Hide sidebar"
          onClick={onHide}
        >
          <PanelLeftClose aria-hidden="true" />
        </Button>
      </div>
      {destinations.map((destination) => {
        const { id, label, icon: Icon } = destination;
        return (
          <Fragment key={id}>
            {renderLink(destination, {
              className: rowClass,
              "data-mobile-slot": id,
              "data-selected": activeId === id,
              children: (
                <>
                  <Icon aria-hidden="true" strokeWidth={1.8} className="size-5" />
                  {label}
                </>
              ),
            })}
          </Fragment>
        );
      })}
    </nav>
  );
}
