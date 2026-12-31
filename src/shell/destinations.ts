import type { LucideIcon } from "lucide-react";

import { LibraryBig, Search, Settings, Target, Timer, Wrench } from "lucide-react";

interface Destination {
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
}

// The app's areas, in tab order. Tools is one destination, so it is one tab.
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

/** The search tab, which sits apart at the trailing end of the bar. */
export const searchDestination = {
  id: "search",
  label: "Search",
  to: "/search",
  icon: Search,
} as const satisfies Destination;

/** The bar's tabs, in a fixed order: every destination but Settings, which opens from each tab's first screen. */
export const tabDestinations = destinations.filter(({ id }) => id !== "settings");
