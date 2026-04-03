"use client";

import { useState, useEffect, useRef } from "react";

/**
 * Counts elapsed seconds since startTime.
 * Returns 0 if startTime is null.
 */
export function useCallTimer(startTime: Date | null): number {
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!startTime) {
      setElapsed(0);
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    // Set immediately
    setElapsed(Math.floor((Date.now() - startTime.getTime()) / 1000));

    intervalRef.current = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime.getTime()) / 1000));
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startTime]);

  return elapsed;
}
