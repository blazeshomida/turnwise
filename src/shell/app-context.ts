import type { NavigationPreferences } from "./navigation-preferences";
import type { RefObject } from "react";

import { createContext, use } from "react";

export type Appearance = "light" | "dark" | "system";

export const appearanceLabels = {
  light: "Light",
  dark: "Dark",
  system: "System",
} as const satisfies Record<Appearance, string>;

export function isAppearance(value: unknown): value is Appearance {
  return value === "light" || value === "dark" || value === "system";
}

interface AppContextValue {
  appearance: Appearance;
  setAppearance: (appearance: Appearance) => void;
  /** Portaled menus and sheets render inside the app's theme root, so the appearance reaches them. */
  portalContainer: RefObject<HTMLDivElement | null>;
  preferences: NavigationPreferences;
  updatePreferences: (update: (current: NavigationPreferences) => NavigationPreferences) => void;
  /** True while the Solve timer runs: the chrome steps aside until it stops. */
  timing: boolean;
  setTiming: (timing: boolean) => void;
}

export const AppContext = createContext<AppContextValue | null>(null);

function useAppContext() {
  const value = use(AppContext);
  if (!value) throw new Error("Turnwise's screens need the app shell.");
  return value;
}

export function usePortalContainer() {
  return useAppContext().portalContainer;
}

export function useAppearance() {
  const { appearance, setAppearance } = useAppContext();
  return [appearance, setAppearance] as const;
}

export function useNavigationPreferences() {
  const { preferences, updatePreferences } = useAppContext();
  return [preferences, updatePreferences] as const;
}

export function useTiming() {
  const { timing, setTiming } = useAppContext();
  return [timing, setTiming] as const;
}
