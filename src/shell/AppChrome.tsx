import type { ChromePlacement } from "./chrome-placement";
import type { ReactNode, RefObject } from "react";

import { Link, useRouter } from "@tanstack/react-router";
import { useCallback } from "react";

import type { RenderNavigationLink } from "@/components/navigation/destination";
import { barDestinations } from "@/components/navigation/destination";
import { IosSidebar } from "@/components/navigation/ios/IosSidebar";
import { IosTabBar } from "@/components/navigation/ios/IosTabBar";
import { TabBar } from "@/components/navigation/TabBar";
import { WidgetsSheet } from "@/screens/solve/WidgetsSheet";

import { useNavigationPreferences } from "./app-context";
import { CustomizeSheet } from "./CustomizeNavigation";
import { destinationForPath, destinations, orderedDestinations } from "./destinations";
import { LibrarySearchLink } from "./SearchLink";

type ChromeDestination = (typeof destinations)[number];

const renderLink: RenderNavigationLink<ChromeDestination> = (item, props) => (
  <Link {...props} to={item.to} activeOptions={{ includeSearch: false }} />
);

/** Names the chrome for page transitions only while one runs (see index.css). */
const transitionNameClass = "[:root:active-view-transition_&]:[view-transition-name:tab-bar]";

export type ScreenAction = "widgets" | undefined;

/**
 * The round button beside the tab bar is always there, so the bar never moves
 * between screens: Widgets on the Solve timer, and the catalog search
 * everywhere else.
 */
function ScreenActionButton({ action }: { action: ScreenAction }): ReactNode {
  return action === "widgets" ? <WidgetsSheet /> : <LibrarySearchLink />;
}

interface AppChromeProps {
  pathname: string;
  screenAction: ScreenAction;
  placement: ChromePlacement;
  onPlacementChange: (placement: ChromePlacement) => void;
  portalContainer: RefObject<HTMLDivElement | null>;
}

/**
 * The app's chrome. On phones, the template's floating bar: the first three
 * visible areas as tabs (Solve, Train and Library unless customized), More for
 * the rest (Tools and Settings), and a round button beside it that is always
 * there, so the bar never moves. On
 * wide screens, the same tabs and action in a bar at the top that can turn
 * into a sidebar listing every area, as on iPad.
 */
export function AppChrome({
  pathname,
  screenAction,
  placement,
  onPlacementChange,
  portalContainer,
}: AppChromeProps) {
  const router = useRouter();
  const [preferences] = useNavigationPreferences();
  const ordered = orderedDestinations(preferences);
  const destination = destinationForPath(pathname);
  const subscribeToNavigation = useCallback(
    (onNavigate: () => void) => router.subscribe("onResolved", onNavigate),
    [router],
  );
  const select = (item: ChromeDestination) => {
    void router.navigate({ to: item.to });
  };
  if (placement === "sidebar") {
    return (
      <div className={transitionNameClass}>
        <IosSidebar
          title="Turnwise"
          destinations={ordered}
          activeId={destination?.id}
          renderLink={renderLink}
          onHide={() => onPlacementChange("top")}
        />
      </div>
    );
  }
  if (placement === "top") {
    return (
      <div
        className={`fixed inset-x-0 top-[max(12px,env(safe-area-inset-top,0px))] z-20 flex justify-center px-3 ${transitionNameClass}`}
      >
        <div className="w-full max-w-lg">
          <IosTabBar
            tabs={barDestinations(ordered)}
            trailing={<ScreenActionButton action={screenAction} />}
            activeId={destination?.id}
            renderLink={renderLink}
            onSelect={select}
            onShowSidebar={() => onPlacementChange("sidebar")}
          />
        </div>
      </div>
    );
  }
  return (
    <TabBar
      destination={destination}
      destinations={ordered}
      appName="Turnwise"
      renderLink={renderLink}
      onSelect={select}
      subscribeToNavigation={subscribeToNavigation}
      renderAction={() => <ScreenActionButton action={screenAction} />}
      Editor={CustomizeSheet}
      portalContainer={portalContainer}
    />
  );
}
