import type { ReactNode } from "react";

import { useEffect, useRef, useState } from "react";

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
  // It mounts closed and opens on the next frame: Base UI animates a sheet in only when
  // it goes from closed to open, so one that mounts open would appear without sliding up.
  const [open, setOpen] = useState(false);
  // Only a sheet that has opened hands back once it closes.
  const opened = useRef(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      opened.current = true;
      setOpen(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <NavigationSheet
      container={container}
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen && opened.current) onClosed();
      }}
      variant="full"
      title={title}
      description={description ?? title}
    >
      {children}
    </NavigationSheet>
  );
}
