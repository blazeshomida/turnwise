import type { Appearance } from "./app-context";
import type { ChromePlacement } from "./chrome-placement";

import { Outlet, useLocation, useMatches } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { Layout } from "@/components/navigation/Layout";
import { useEdgeSwipeBack } from "@/shell/use-edge-swipe-back";

import { AppContext } from "./app-context";
import { AppChrome } from "./AppChrome";
import { useChromePlacement } from "./chrome-placement";
import { defaultPreferences } from "./destinations";

/** The room the page leaves for the chrome in each placement. */
const layoutFrame: Record<ChromePlacement, string | undefined> = {
  bottom: undefined,
  top: "pt-[calc(86px_+_env(safe-area-inset-top,0px))] pb-10",
  sidebar: "pb-10",
};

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

/** The app frame: the template's tab bar with More on phones, and a top bar or sidebar on wide screens. */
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

  useEdgeSwipeBack();
  const chromeHidden = timing || fullscreen;
  const { placement, onPlacementChange } = useChromePlacement();
  return (
    <AppContext value={context}>
      <Layout
        dark={dark}
        portalContainer={portalContainer}
        header={null}
        className={!chromeHidden && placement === "sidebar" ? "pl-[284px]" : undefined}
        frameClassName={chromeHidden ? undefined : layoutFrame[placement]}
        footer={
          chromeHidden ? null : (
            <AppChrome
              pathname={pathname}
              screenAction={screenAction}
              placement={placement}
              onPlacementChange={onPlacementChange}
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
