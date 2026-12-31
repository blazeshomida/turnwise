import type { NavigationDestination, RenderNavigationLink } from "../destination";

import { cn } from "cn";
import { PanelLeft } from "lucide-react";
import { Fragment } from "react";

import { Button } from "@/components/ui/button";

import { glassClass } from "../styles";

interface IosTabBarProps<D extends NavigationDestination> {
  tabs: readonly D[];
  /** The search tab, shown apart at the trailing end as iOS 26 does. */
  search: D;
  activeId: string | undefined;
  renderLink: RenderNavigationLink<D>;
  /** Wide screens: a leading button that turns the bar into a sidebar. */
  onShowSidebar?: (() => void) | undefined;
}

/**
 * A tab: its icon above a one-word label. The selected tab is tinted, with a
 * capsule behind both its icon and label.
 */
const tabClass = cn(
  "relative flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1",
  "text-[10px] leading-none font-medium text-foreground no-underline",
  "transition-colors duration-160 motion-reduce:duration-0",
  "data-[selected=true]:bg-foreground/8 data-[selected=true]:text-blue-500",
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
);

const circleClass = cn(
  "flex size-[62px] flex-none items-center justify-center rounded-full text-foreground",
  glassClass,
  "data-[selected=true]:text-blue-500",
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
);

/**
 * An iOS 26 style tab bar: a floating glass capsule of labelled tabs, with the
 * search tab as its own circle at the trailing end. It only navigates; screen
 * actions live in each screen's toolbar. On wide screens it can sit at the top
 * with a button that turns it into a sidebar.
 */
export function IosTabBar<D extends NavigationDestination>({
  tabs,
  search,
  activeId,
  renderLink,
  onShowSidebar,
}: IosTabBarProps<D>) {
  const SearchIcon = search.icon;
  return (
    // The bar fills the width between the screen's margins: the tabs capsule
    // takes what the search circle leaves, and each tab gets an equal share.
    <nav aria-label="Tabs" className="flex w-full min-w-0 items-center gap-2">
      {onShowSidebar && (
        <Button
          variant="ghost"
          className={cn(circleClass, "size-11")}
          aria-label="Show sidebar"
          onClick={onShowSidebar}
        >
          <PanelLeft aria-hidden="true" />
        </Button>
      )}
      <div className={cn("flex h-[62px] min-w-0 flex-1 rounded-full p-1", glassClass)}>
        {tabs.map((tab) => {
          const { id, label, icon: Icon } = tab;
          return (
            <Fragment key={id}>
              {renderLink(tab, {
                className: tabClass,
                "data-mobile-slot": id,
                "data-selected": activeId === id,
                children: (
                  <>
                    <Icon aria-hidden="true" strokeWidth={1.8} className="size-6" />
                    {label}
                  </>
                ),
              })}
            </Fragment>
          );
        })}
      </div>
      {renderLink(search, {
        className: circleClass,
        "data-mobile-slot": search.id,
        "data-selected": activeId === search.id,
        children: (
          <>
            <SearchIcon aria-hidden="true" strokeWidth={1.8} className="size-6" />
            <span className="sr-only">{search.label}</span>
          </>
        ),
      })}
    </nav>
  );
}
