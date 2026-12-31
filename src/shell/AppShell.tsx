import type { Appearance } from "./app-context";

import { Link, Outlet, useLocation, useMatches, useRouter } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { Layout } from "@/components/navigation/Layout";
import { TabBar } from "@/components/navigation/TabBar";
import { WidgetsMenu } from "@/screens/solve/WidgetsMenu";
import { HistorySearchLink, LibrarySearchLink } from "@/shell/SearchLink";
import { useEdgeSwipeBack } from "@/shell/use-edge-swipe-back";

import { AppContext } from "./app-context";
import { CustomizeSheet } from "./CustomizeNavigation";
import { defaultPreferences, destinationForPath, menuDestinations } from "./destinations";

const darkQuery = "(prefers-color-scheme: dark)";

/** shadcn's neutral background in each theme, for the browser and Home Screen chrome (index.html). */
const themeColors = { light: "#ffffff", dark: "#0a0a0a" } as const;

function subscribeToColorScheme(onChange: () => void) {
  const query = window.matchMedia(darkQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersDark() {
  return useSyncExternalStore(
    subscribeToColorScheme,
    () => window.matchMedia(darkQuery).matches,
    () => false,
  );
}

/** The page behind the app and the theme-color tags follow the chosen appearance. */
function useDocumentAppearance(dark: boolean) {
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
      meta.content = dark ? themeColors.dark : themeColors.light;
    }
  }, [dark]);
}

/** The app frame: the template's floating tab bar with More, and the screen's round action. */
export function AppShell() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const fullscreen = useMatches({
    select: (matches) => matches.some((match) => match.staticData.fullscreen === true),
  });
  // The deepest route that names a round action decides it.
  const screenAction = useMatches({
    select: (matches) =>
      matches.findLast((match) => match.staticData.screenAction)?.staticData.screenAction,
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
  useEdgeSwipeBack();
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
              renderAction={(control) =>
                screenAction === "widgets" ? (
                  <WidgetsMenu {...control} />
                ) : screenAction === "library-search" ? (
                  <LibrarySearchLink />
                ) : screenAction === "history-search" ? (
                  <HistorySearchLink />
                ) : null
              }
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
