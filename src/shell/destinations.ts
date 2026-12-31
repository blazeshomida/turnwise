import type { LucideIcon } from "lucide-react";

import { LibraryBig, Settings, Target, Timer, Wrench } from "lucide-react";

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

export type AppDestination = (typeof destinations)[number];
export type DestinationId = AppDestination["id"];

/** Every screen belongs to the area named by its path's first segment. */
export function destinationForPath(pathname: string) {
  const area = pathname.split("/").find((segment) => segment !== "");
  return destinations.find((destination) => destination.id === area);
}
