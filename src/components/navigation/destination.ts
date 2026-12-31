import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactElement } from "react";

/** IDs must be unique; "more" is the More slot's reserved id. */
export interface NavigationDestination<Id extends string = string> {
  id: Id;
  label: string;
  icon: LucideIcon;
}

interface NavigationLinkProps extends Pick<
  ComponentProps<"a">,
  "className" | "children" | "onClick"
> {
  "data-mobile-slot"?: string;
  "data-selected"?: boolean;
  "data-scrub-over"?: boolean;
  "data-menu-destination"?: string;
}

export type RenderNavigationLink<D extends NavigationDestination> = (
  destination: D,
  props: NavigationLinkProps,
) => ReactElement;

export function destinationById<D extends NavigationDestination>(
  destinations: readonly D[],
  id: D["id"],
) {
  const destination = destinations.find((item) => item.id === id);
  if (!destination) throw new Error(`Unknown destination: ${id}`);
  return destination;
}

/** The bar always shows this many tabs beside More; the rest are in More. */
export const barSize = 3;

export function barDestinations<D extends NavigationDestination>(ordered: readonly D[]) {
  return ordered.slice(0, barSize);
}

/** The destinations in More: everything after the bar's tabs. */
export function overflowDestinations<D extends NavigationDestination>(ordered: readonly D[]) {
  return ordered.slice(barSize);
}

/** The bar slot a destination selects: its own tab, or More for one listed there. */
export function slotFor(
  destination: NavigationDestination | undefined,
  ordered: readonly NavigationDestination[],
) {
  if (!destination) return undefined;
  return barDestinations(ordered).some((tab) => tab.id === destination.id)
    ? destination.id
    : "more";
}
