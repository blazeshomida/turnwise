import type { ReactElement, ReactNode, RefObject } from "react";

import { Drawer } from "@base-ui/react/drawer";
import { cn } from "cn";
import { Check, ChevronLeft, X } from "lucide-react";
import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";

import { glassClass } from "./styles";

export interface SheetControl {
  open?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Where focus returns when a sheet opened from elsewhere closes. */
  finalFocus?: RefObject<HTMLElement | null> | undefined;
  /** Runs once the open or close animation ends, so a route sheet can navigate after closing. */
  onOpenChangeComplete?: ((open: boolean) => void) | undefined;
}

/** The header's trailing Done button: grey until the task can finish, then filled. */
export interface SheetConfirm {
  label: string;
  onConfirm: () => void;
  disabled?: boolean | undefined;
}

interface NavigationSheetProps extends SheetControl {
  container: RefObject<HTMLDivElement | null>;
  trigger?: ReactElement | undefined;
  variant: "full" | "partial";
  /**
   * Heights the sheet can rest at (detents), as Base UI snap points, shortest first.
   * Tapping the grabber steps through them. Wide screens show a centred sheet instead.
   */
  snapPoints?: Drawer.Root.SnapPoint[] | undefined;
  /** Where the sheet opens; the tallest snap point if left out. */
  openSnapPoint?: Drawer.Root.SnapPoint | undefined;
  /**
   * Opens the sheet just tall enough for its content, with the snap points
   * above that, in place of openSnapPoint.
   */
  fitContent?: boolean | undefined;
  /** On a later step of a flow, Back replaces Close on the leading edge. */
  onBack?: (() => void) | undefined;
  confirm?: SheetConfirm | undefined;
  title: string;
  description: string;
  children: ReactNode;
}

/** Tablets and wider show a centred sheet over the dimmed page, as on iPad. */
const centeredQuery = "(min-width: 768px)";

function useCentered() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(centeredQuery);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(centeredQuery).matches,
    () => false,
  );
}

interface FitProbeProps {
  onFit: (height: string) => void;
}

/**
 * How tall the sheet needs to be to show all its content: from the sheet's top
 * edge to the end of its content, plus the sheet's bottom padding (the safe
 * area). The full-height sheet is taller than that, so its own height can't be
 * used; the content area is only as tall as what it holds.
 */
function measureFitHeight(sheet: HTMLElement, area: HTMLElement, bottomPadding: number) {
  const above = area.getBoundingClientRect().top - sheet.getBoundingClientRect().top;
  return `${Math.ceil(above + area.scrollHeight + bottomPadding)}px`;
}

/**
 * Measures the sheet's fitted height before it is painted, and again when its
 * content resizes. It finds the sheet and the content area from its own empty
 * element: a parent's refs are not attached yet when a child's layout effect
 * runs, so the sheet's own refs would still be empty here.
 */
function FitProbe({ onFit }: FitProbeProps) {
  const probeRef = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const area = probeRef.current?.parentElement;
    const sheet = area?.closest<HTMLElement>("[data-mobile-sheet]");
    if (!area || !sheet) return undefined;
    // Read once, while the sheet is unsnapped: once it rests at a lower detent its
    // bottom padding also covers the part of the sheet below the screen.
    const bottomPadding = Number.parseFloat(getComputedStyle(sheet).paddingBottom) || 0;
    onFit(measureFitHeight(sheet, area, bottomPadding));
    const observer = new ResizeObserver(() => {
      onFit(measureFitHeight(sheet, area, bottomPadding));
    });
    for (const child of area.children) observer.observe(child);
    return () => {
      observer.disconnect();
    };
  }, [onFit]);
  return <span ref={probeRef} hidden />;
}

/** The next detent up, wrapping back to the shortest, for a tap on the grabber. */
function nextSnapPoint(
  points: readonly Drawer.Root.SnapPoint[],
  current: Drawer.Root.SnapPoint | null,
) {
  const index = current === null ? -1 : points.indexOf(current);
  return points[(index + 1) % points.length] ?? null;
}

export function NavigationSheet({
  container,
  trigger,
  open,
  onOpenChange,
  finalFocus,
  onOpenChangeComplete,
  variant,
  title,
  description,
  snapPoints,
  openSnapPoint,
  fitContent = false,
  onBack,
  confirm,
  children,
}: NavigationSheetProps) {
  const popupRef = useRef<HTMLDivElement>(null);
  const centered = useCentered();
  const fitsContent = fitContent;
  const [fitHeight, setFitHeight] = useState<string | null>(null);
  const points = fitsContent && fitHeight ? [fitHeight, ...(snapPoints ?? [1])] : snapPoints;
  const detents = centered ? undefined : points;
  const openPoint = fitsContent ? fitHeight : (openSnapPoint ?? snapPoints?.at(-1) ?? null);
  const [snapPoint, setSnapPoint] = useState<Drawer.Root.SnapPoint | null>(openPoint);
  const fitRef = useRef<string | null>(null);
  const onFit = useCallback((height: string) => {
    const previous = fitRef.current;
    if (previous === height) return;
    fitRef.current = height;
    setFitHeight(height);
    // Follow the new height only while the sheet sits at the fitted detent.
    setSnapPoint((current) => (current === null || current === previous ? height : current));
  }, []);

  return (
    // Base UI's Drawer brings the sheet gestures: swipe down to dismiss with
    // velocity-aware release, rubber-banding past the top, snap points, and
    // arbitration with scrolling content.
    <Drawer.Root
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(isOpen) => {
        // Each opening starts at its opening detent again; a fitted sheet measures again.
        if (!isOpen) {
          fitRef.current = null;
          setFitHeight(null);
          setSnapPoint(fitsContent ? null : openPoint);
        }
        onOpenChangeComplete?.(isOpen);
      }}
      {...(detents ? { snapPoints: detents, snapPoint, onSnapPointChange: setSnapPoint } : {})}
    >
      {trigger && <Drawer.Trigger render={trigger} />}
      <Drawer.Portal container={container}>
        <Drawer.Backdrop
          className={backdropClass}
          data-mobile-backdrop={variant}
          data-snap-points={detents ? "" : undefined}
        />
        <Drawer.Viewport className="pointer-events-none fixed inset-0 z-41 flex items-end justify-center overflow-clip md:items-center md:p-6">
          <Drawer.Popup
            ref={popupRef}
            initialFocus={popupRef}
            finalFocus={finalFocus}
            className={sheetClass}
            data-mobile-sheet={variant}
            data-snap-points={detents ? "" : undefined}
          >
            <Grabber
              detents={detents}
              onStep={() => detents && setSnapPoint(nextSnapPoint(detents, snapPoint))}
            />
            {/*
             * The iOS sheet header: a round Close (or Back on a later step) leading, the
             * title centred, and Done trailing when the sheet has a task to finish.
             * Dragging down anywhere on the sheet also dismisses it.
             */}
            <header className="grid flex-none grid-cols-[44px_1fr_44px] items-center gap-2 pb-3 text-center">
              {onBack ? (
                <Button
                  variant="ghost"
                  size="icon-lg"
                  className={roundHeaderButtonClass}
                  aria-label="Back"
                  onClick={onBack}
                >
                  <ChevronLeft aria-hidden="true" />
                </Button>
              ) : (
                <Drawer.Close
                  render={
                    <Button variant="ghost" size="icon-lg" className={roundHeaderButtonClass} />
                  }
                  aria-label="Close sheet"
                >
                  <X aria-hidden="true" />
                </Drawer.Close>
              )}
              <Drawer.Title className="text-base font-semibold">{title}</Drawer.Title>
              {confirm ? (
                <Button
                  size="icon-lg"
                  className={cn(
                    roundHeaderButtonClass,
                    "bg-primary text-primary-foreground shadow-none ring-0 before:hidden hover:bg-primary/90 disabled:bg-secondary disabled:text-muted-foreground disabled:opacity-100",
                  )}
                  aria-label={confirm.label}
                  disabled={confirm.disabled}
                  onClick={confirm.onConfirm}
                >
                  <Check aria-hidden="true" />
                </Button>
              ) : (
                <span aria-hidden="true" />
              )}
              <Drawer.Description className="sr-only">{description}</Drawer.Description>
            </header>
            <Drawer.Content className="-mx-1 min-h-0 overflow-y-auto overscroll-contain px-1 pt-4 pb-1">
              {children}
              {fitsContent && !centered && <FitProbe onFit={onFit} />}
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

/** The header's round buttons, at the 44px touch target, in the chrome's translucent material. */
const roundHeaderButtonClass = cn(
  "touch-target-44 size-11 rounded-full hover:bg-popover/70 dark:hover:bg-popover/70",
  glassClass,
  "focus-outline-inset focus-visible:border-transparent focus-visible:ring-0",
);

interface GrabberProps {
  detents: readonly Drawer.Root.SnapPoint[] | undefined;
  onStep: () => void;
}

/**
 * The grabber shows the sheet can be dragged. On a resizable sheet it is also a
 * button: a tap, or VoiceOver, steps to the next height.
 */
function Grabber({ detents, onStep }: GrabberProps) {
  const bar = (
    <span className="block h-[5px] w-9 rounded-full bg-foreground/22" aria-hidden="true" />
  );
  const place = "absolute top-0 left-1/2 flex -translate-x-1/2 justify-center md:hidden";
  if (!detents || detents.length < 2) {
    return (
      <span className={cn(place, "pt-1.5")} data-mobile-grabber="">
        {bar}
      </span>
    );
  }
  return (
    <button
      type="button"
      className={cn(place, "h-5 w-16 pt-1.5 outline-none focus-visible:outline-2")}
      aria-label="Resize sheet"
      onClick={onStep}
      data-mobile-grabber=""
    >
      {bar}
    </button>
  );
}

/**
 * The dimmed page behind a sheet. It lightens as the sheet is dragged down, and
 * runs at about 85% of the matching sheet's duration (the saved V2.5 fixture).
 */
const backdropClass = cn(
  // It only dims the app behind: the app's own layers blur (SheetIndent.tsx). A backdrop
  // blur here, faded by this element's opacity, laid a blurred copy over the sharp page and
  // made text and the card's edges glow. With detents it stays at 60% or more at the lowest
  // one (Base UI's progress is 1 there) and fades fully only as the sheet closes; without
  // detents it follows the drag down.
  "fixed inset-0 z-40 bg-black/40 opacity-[calc(1_-_var(--drawer-swipe-progress,0))] data-snap-points:opacity-[calc(1_-_0.4*var(--drawer-swipe-progress,0))]",
  "transition-opacity duration-255 ease-out data-swiping:duration-0 data-[mobile-backdrop=full]:duration-323",
  "data-ending-style:opacity-0 data-ending-style:duration-187 data-ending-style:ease-in data-starting-style:opacity-0",
  "data-[mobile-backdrop=full]:data-ending-style:duration-238 motion-reduce:duration-0!",
);

/** The position Base UI's Drawer drives through its drag and snap offsets. */
const sheetOffset =
  "[transform:translateY(calc(var(--drawer-snap-point-offset,0px)_+_var(--drawer-swipe-movement-y,0px)))]";

/**
 * A sheet, shaped like an iOS sheet: rounded top corners and a grabber at every
 * height. Partial ones open in 300ms and close in 220ms, full ones in 380ms
 * and 280ms, and a fast flick closes faster (Base UI scales
 * --drawer-swipe-strength by the release velocity). While a finger is down the
 * sheet follows it exactly; at a lower snap point the scroll area ends at the
 * screen's bottom edge.
 */
const sheetClass = cn(
  "pointer-events-auto relative flex max-h-dvh w-[min(100%,36rem)] touch-none flex-col rounded-t-[28px] bg-popover text-foreground outline-none",
  "[--sheet-pad-left:max(16px,env(safe-area-inset-left,0px))] [--sheet-pad-right:max(16px,env(safe-area-inset-right,0px))]",
  "pr-(--sheet-pad-right) pb-[max(24px,env(safe-area-inset-bottom,0px))] pl-(--sheet-pad-left)",
  "data-snap-points:pb-[max(max(24px,env(safe-area-inset-bottom,0px)),calc(var(--drawer-snap-point-offset,0px)_+_var(--drawer-swipe-movement-y,0px)))]",
  "data-[mobile-sheet=partial]:max-h-[min(80dvh,calc(100dvh_-_max(16px,env(safe-area-inset-top,0px))))] data-[mobile-sheet=partial]:pt-4",
  // The tallest sheet stops just below the top safe area, as on iOS, so the page behind
  // still shows above it and the sheet keeps its rounded top corners at every height.
  "data-[mobile-sheet=full]:h-[calc(100dvh_-_max(12px,env(safe-area-inset-top,0px))_-_10px)] data-[mobile-sheet=full]:pt-4",
  sheetOffset,
  // Tablets and wider: a centred sheet with all corners rounded, rising from below the screen.
  "md:h-auto! md:max-h-[min(44rem,85dvh)]! md:rounded-[28px] md:pt-5! md:data-ending-style:[transform:translateY(100dvh)] md:data-starting-style:[transform:translateY(100dvh)]",
  "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-swiping:duration-0 data-swiping:select-none data-[mobile-sheet=full]:duration-380",
  "data-ending-style:[transform:translateY(100%)] data-starting-style:[transform:translateY(100%)]",
  "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)_*_220ms)] data-ending-style:ease-[cubic-bezier(0.4,0,1,1)]",
  "data-[mobile-sheet=full]:data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)_*_280ms)] motion-reduce:duration-0!",
);
