import { useEffect, useSyncExternalStore } from "react";

const darkQuery = "(prefers-color-scheme: dark)";

/** shadcn's neutral background in each theme, for the browser and Home Screen chrome (index.html). */
const themeColors = { light: "#ffffff", dark: "#0a0a0a" } as const;

function subscribeToColorScheme(onChange: () => void) {
  const query = window.matchMedia(darkQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function usePrefersDark() {
  return useSyncExternalStore(
    subscribeToColorScheme,
    () => window.matchMedia(darkQuery).matches,
    () => false,
  );
}

/** The page behind the app and the theme-color tags follow the chosen appearance. */
export function useDocumentAppearance(dark: boolean) {
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
      meta.content = dark ? themeColors.dark : themeColors.light;
    }
  }, [dark]);
}
