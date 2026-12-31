import { useEffect, useRef, useState } from "react";

/** A plain stopwatch for the placeholder timer; nothing is saved. */
export function useStopwatch() {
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
export function formatTime(milliseconds: number) {
  const hundredths = Math.floor(milliseconds / 10);
  const minutes = Math.floor(hundredths / 6000);
  const seconds = Math.floor((hundredths % 6000) / 100);
  const rest = String(hundredths % 100).padStart(2, "0");
  return minutes > 0
    ? `${minutes}:${String(seconds).padStart(2, "0")}.${rest}`
    : `${seconds}.${rest}`;
}
