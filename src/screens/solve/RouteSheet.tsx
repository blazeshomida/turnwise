import type { ReactNode } from "react";

import { useState } from "react";

import { NavigationSheet } from "@/components/navigation/NavigationSheet";
import { usePortalContainer } from "@/shell/app-context";

interface RouteSheetProps {
  title: string;
  description?: string;
  /** Where the route goes once the sheet has finished closing. */
  onClosed: () => void;
  children: ReactNode;
}

/**
 * A full-screen sheet that is its own route: it opens with
 * the route and, once dismissed, hands back to the screen beneath.
 */
export function RouteSheet({ title, description, onClosed, children }: RouteSheetProps) {
  const container = usePortalContainer();
  const [open, setOpen] = useState(true);
  return (
    <NavigationSheet
      container={container}
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen) onClosed();
      }}
      variant="full"
      title={title}
      description={description ?? title}
    >
      {children}
    </NavigationSheet>
  );
}
