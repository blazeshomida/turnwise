import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactElement } from "react";

/** IDs must be unique. */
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
