import type { Appearance } from "./app-context";

import { Link, Outlet, useLocation, useMatches, useRouter } from "@tanstack/react-router";
import { useCallback, useMemo, useRef, useState } from "react";

import { Layout } from "@/components/navigation/Layout";
import { TabBar } from "@/components/navigation/TabBar";
import { WidgetsMenu } from "@/screens/solve/WidgetsMenu";

import { AppContext } from "./app-context";
import { useDocumentAppearance, usePrefersDark } from "./appearance";
import { CustomizeSheet } from "./CustomizeNavigation";
import { destinationForPath } from "./destinations";
import { defaultPreferences, menuDestinations } from "./navigation-preferences";
import "./static-data";

/** The app frame: the template's floating tab bar with More, and the screen's round action. */
export function AppShell() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const fullscreen = useMatches({
    select: (matches) => matches.some((match) => match.staticData.fullscreen === true),
  });
  const widgets = useMatches({
    select: (matches) => matches.some((match) => match.staticData.screenAction === "widgets"),
  });
  const destination = destinationForPath(pathname);
  const [appearance, setAppearance] = useState<Appearance>("system");
  const prefersDark = usePrefersDark();
  const dark = appearance === "dark" || (appearance === "system" && prefersDark);
  const portalContainer = useRef<HTMLDivElement>(null);
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [timing, setTiming] = useState(false);
  useDocumentAppearance(dark);
  const context = useMemo(
    () => ({
      appearance,
      setAppearance,
      portalContainer,
      preferences,
      updatePreferences: setPreferences,
      timing,
      setTiming,
    }),
    [appearance, preferences, timing],
  );

  const router = useRouter();
  const subscribeToNavigation = useCallback(
    (onNavigate: () => void) => router.subscribe("onResolved", onNavigate),
    [router],
  );
  const chromeHidden = timing || fullscreen;
  return (
    <AppContext value={context}>
      <Layout
        dark={dark}
        portalContainer={portalContainer}
        header={null}
        footer={
          chromeHidden ? null : (
            <TabBar
              destination={destination}
              destinations={menuDestinations(preferences)}
              appName="Turnwise"
              renderLink={(item, props) => (
                <Link {...props} to={item.to} activeOptions={{ includeSearch: false }} />
              )}
              onSelect={(item) => {
                void router.navigate({ to: item.to });
              }}
              subscribeToNavigation={subscribeToNavigation}
              renderAction={(control) => (widgets ? <WidgetsMenu {...control} /> : null)}
              Editor={CustomizeSheet}
              portalContainer={portalContainer}
            />
          )
        }
      >
        <Outlet />
      </Layout>
    </AppContext>
  );
}
