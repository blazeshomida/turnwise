import type { ChromePlacement } from "./chrome-placement";

import { Link, useRouter } from "@tanstack/react-router";

import type { RenderNavigationLink } from "@/components/navigation/destination";
import { destinationById } from "@/components/navigation/destination";
import { IosSidebar } from "@/components/navigation/ios/IosSidebar";
import { IosTabBar } from "@/components/navigation/ios/IosTabBar";
import { LayoutFooter } from "@/components/navigation/Layout";

import { useNavigationPreferences } from "./app-context";
import { destinations, searchDestination, tabDestinations } from "./destinations";

type ChromeDestination = (typeof destinations)[number] | typeof searchDestination;

const renderLink: RenderNavigationLink<ChromeDestination> = (item, props) => (
  <Link {...props} to={item.to} activeOptions={{ includeSearch: false }} />
);

const settings = destinationById(destinations, "settings");

interface AppChromeProps {
  /** The area of the current screen, by its path's first segment. */
  activeId: string | undefined;
  placement: ChromePlacement;
  onPlacementChange: (placement: ChromePlacement) => void;
}

/**
 * The iOS style chrome: the tab bar floating at the bottom on phones, at the
 * top on wide screens, where it can turn into a sidebar. The tab bar stays out
 * of page transitions.
 */
export function AppChrome({ activeId, placement, onPlacementChange }: AppChromeProps) {
  const [preferences] = useNavigationPreferences();
  const router = useRouter();
  const tabs = tabDestinations(preferences);
  if (placement === "sidebar") {
    return (
      <div className="[:root:active-view-transition_&]:[view-transition-name:tab-bar]">
        <IosSidebar
          title="Turnwise"
          destinations={[...tabs, searchDestination, settings]}
          activeId={activeId}
          renderLink={renderLink}
          onHide={() => onPlacementChange("top")}
        />
      </div>
    );
  }
  const bar = (
    <IosTabBar
      tabs={tabs}
      search={searchDestination}
      activeId={activeId}
      renderLink={renderLink}
      onSelect={(tab) => {
        void router.navigate({ to: tab.to });
      }}
      onShowSidebar={placement === "top" ? () => onPlacementChange("sidebar") : undefined}
    />
  );
  if (placement === "top") {
    return (
      <div className="fixed inset-x-0 top-[max(12px,env(safe-area-inset-top,0px))] z-20 flex justify-center px-3 [:root:active-view-transition_&]:[view-transition-name:tab-bar]">
        <div className="w-full max-w-lg">{bar}</div>
      </div>
    );
  }
  return (
    <LayoutFooter className="[:root:active-view-transition_&]:[view-transition-name:tab-bar]">
      {bar}
    </LayoutFooter>
  );
}
