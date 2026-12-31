import type { DestinationId } from "./destinations";

import { destinationById } from "@/components/navigation/destination";
import type { NavigationPreferences as Preferences } from "@/components/navigation/navigation-preferences";

import { destinations } from "./destinations";

export type NavigationPreferences = Preferences<DestinationId>;

export const defaultPreferences: NavigationPreferences = {
  visible: destinations.map(({ id }) => id),
  hidden: [],
};

/** More lists every visible destination in order; hidden ones are left out. */
export function menuDestinations({ visible }: NavigationPreferences) {
  return visible.map((id) => destinationById(destinations, id));
}
