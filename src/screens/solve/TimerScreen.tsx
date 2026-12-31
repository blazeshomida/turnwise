import type { ReactNode } from "react";

import { useEffect, useRef, useState } from "react";

import { useTiming } from "@/shell/app-context";
import { SettingsLink } from "@/shell/SettingsLink";

import { InsightsHistory } from "./InsightsHistory";
import { SessionMenu } from "./SessionMenu";
import { WidgetsSheet } from "./WidgetsSheet";

/** A plain stopwatch for the placeholder timer; nothing is saved. */
function useStopwatch() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startedAt = useRef(0);

  useEffect(() => {
    if (!running) return undefined;
    let frame = 0;
    const tick = () => {
      setElapsed(performance.now() - startedAt.current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  function start() {
    startedAt.current = performance.now();
    setElapsed(0);
    setRunning(true);
  }

  function stop() {
    setElapsed(performance.now() - startedAt.current);
    setRunning(false);
  }

  return { running, elapsed, start, stop };
}

/** Seconds with hundredths, as timers show them: 12.34 or 1:02.34. */
function formatTime(milliseconds: number) {
  const hundredths = Math.floor(milliseconds / 10);
  const minutes = Math.floor(hundredths / 6000);
  const seconds = Math.floor((hundredths % 6000) / 100);
  const rest = String(hundredths % 100).padStart(2, "0");
  return minutes > 0
    ? `${minutes}:${String(seconds).padStart(2, "0")}.${rest}`
    : `${seconds}.${rest}`;
}

/** A fixed sample until scrambles are generated. */
const sampleScramble = "R U2 F' L2 D B2 R' U' F2 L' D2 R2 U B2 F' D' L2 U2 R";

interface TimerScreenProps {
  sessionId: string;
  /** A sheet route open over the timer. */
  children?: ReactNode;
}

/**
 * Solve's timer: the session button top left, then Insights and History,
 * Widgets and Settings top right, the scramble then the time in the middle.
 * While it runs, everything else steps aside and any tap stops it.
 */
export function TimerScreen({ sessionId, children }: TimerScreenProps) {
  const [timing, setTiming] = useTiming();
  const stopwatch = useStopwatch();

  // The chrome comes back if the timer leaves the screen while running.
  useEffect(() => () => setTiming(false), [setTiming]);

  function toggle() {
    if (stopwatch.running) {
      stopwatch.stop();
      setTiming(false);
    } else {
      stopwatch.start();
      setTiming(true);
    }
  }

  const time = formatTime(stopwatch.elapsed);
  return (
    <>
      {timing ? null : (
        <header className="flex min-h-11 items-center justify-between gap-3 pt-4">
          <SessionMenu sessionId={sessionId} />
          <div className="flex flex-none items-center gap-2">
            <InsightsHistory sessionId={sessionId} />
            <WidgetsSheet />
            <SettingsLink />
          </div>
        </header>
      )}
      <section className="flex min-h-[65dvh] flex-col items-center justify-center gap-8 text-center">
        <p
          className={
            timing ? "invisible" : "max-w-sm font-mono text-lg leading-relaxed text-balance"
          }
          aria-label="Scramble"
        >
          {sampleScramble}
        </p>
        <button
          type="button"
          onClick={toggle}
          className={
            timing
              ? "fixed inset-0 z-30 flex items-center justify-center bg-background outline-none"
              : "rounded-3xl px-6 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          }
          aria-label={timing ? `Stop timer at ${time}` : "Start timer"}
        >
          <span className="font-mono text-7xl font-semibold tabular-nums">{time}</span>
        </button>
        <p className={timing ? "invisible" : "text-sm text-muted-foreground"}>
          Placeholder timer: tap the time to start and stop. Nothing is saved yet.
        </p>
      </section>
      {children}
    </>
  );
}
