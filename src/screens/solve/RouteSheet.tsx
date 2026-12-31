import type { Drawer } from "@base-ui/react/drawer";
import type { ReactNode } from "react";

import { useEffect, useRef, useState } from "react";

import { NavigationSheet } from "@/components/navigation/NavigationSheet";
import { usePortalContainer } from "@/shell/app-context";

interface RouteSheetProps {
  title: string;
  description?: string;
  /** Where the route goes once the sheet has finished closing. */
  onClosed: () => void;
  /** A trailing Done button that closes the sheet, with this label for assistive tech. */
  doneLabel?: string;
  children: ReactNode;
}

/**
 * A full-screen sheet that is its own route: it opens with
 * the route and, once dismissed, hands back to the screen beneath.
 */
/** Route sheets open at half height (iOS's medium detent) and drag up to full. */
const routeSnapPoints: Drawer.Root.SnapPoint[] = [0.5, 1];

export function RouteSheet({ title, description, onClosed, doneLabel, children }: RouteSheetProps) {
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
      snapPoints={routeSnapPoints}
      openSnapPoint={0.5}
      confirm={doneLabel ? { label: doneLabel, onConfirm: () => setOpen(false) } : undefined}
      title={title}
      description={description ?? title}
    >
      {children}
    </NavigationSheet>
  );
}
