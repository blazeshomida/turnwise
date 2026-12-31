import type { ReactNode } from "react";

import { cn } from "cn";

import { sectionLabelClass } from "@/components/navigation/styles";
import { ItemGroup } from "@/components/ui/item";

interface PlaceholderProps {
  /** What the screen will hold, from the route plan. */
  purpose: string;
  /** What someone will do there once it is built. */
  actions: readonly string[];
  /** RowLinks to the screens this one leads to. */
  children?: ReactNode;
}

/** A screen that isn't built yet: its purpose, its planned actions and where it leads. */
export function Placeholder({ purpose, actions, children }: PlaceholderProps) {
  return (
    <div className="turnwise-placeholder">
      <p className="mt-4 inline-flex rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
        Placeholder
      </p>
      <p className="mt-3 text-pretty">{purpose}</p>
      <h2 className={cn("mt-6 mb-2.5", sectionLabelClass)}>Planned actions</h2>
      <ul className="grid list-disc gap-1 ps-8 text-sm text-muted-foreground">
        {actions.map((action) => (
          <li key={action}>{action}</li>
        ))}
      </ul>
      {children ? (
        <>
          <h2 className={cn("mt-6 mb-2.5", sectionLabelClass)}>Go to</h2>
          <ItemGroup render={<div />} className="turnwise-links">
            {children}
          </ItemGroup>
        </>
      ) : null}
    </div>
  );
}
