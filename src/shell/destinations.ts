import type { LucideIcon } from "lucide-react";

import { LibraryBig, Search, Settings, Target, Timer, Wrench } from "lucide-react";

import { destinationById } from "@/components/navigation/destination";
import type { NavigationPreferences as Preferences } from "@/components/navigation/navigation-preferences";

interface Destination {
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
}

// The default order: the first three visible destinations are bar tabs and More
// lists them all (navigation-preferences.ts). Tools is one destination, so it
// can only be pinned as a whole.
export const destinations = [
  { id: "solve", label: "Solve", to: "/solve", icon: Timer },
  { id: "train", label: "Train", to: "/train", icon: Target },
  { id: "library", label: "Library", to: "/library", icon: LibraryBig },
  { id: "tools", label: "Tools", to: "/tools", icon: Wrench },
  { id: "settings", label: "Settings", to: "/settings", icon: Settings },
] as const satisfies readonly Destination[];

export type DestinationId = (typeof destinations)[number]["id"];

/** Every screen belongs to the area named by its path's first segment. */
export function destinationForPath(pathname: string) {
  const area = pathname.split("/").find((segment) => segment !== "");
  return destinations.find((destination) => destination.id === area);
}

export type NavigationPreferences = Preferences<DestinationId>;

export const defaultPreferences: NavigationPreferences = {
  visible: destinations.map(({ id }) => id),
  hidden: [],
};

/** More lists every visible destination in order; hidden ones are left out. */
export function menuDestinations({ visible }: NavigationPreferences) {
  return visible.map((id) => destinationById(destinations, id));
}

/** The iOS bar's search tab, which sits apart at the trailing end. */
export const searchDestination = {
  id: "search",
  label: "Search",
  to: "/search",
  icon: Search,
} as const satisfies Destination;

/**
 * The iOS bar's tabs: every visible destination but Settings, which opens from
 * the top right of each tab's first screen instead of a More tab.
 */
export function tabDestinations(preferences: NavigationPreferences) {
  return menuDestinations(preferences).filter(({ id }) => id !== "settings");
}
