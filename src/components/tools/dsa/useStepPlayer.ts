"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Shared step player for DSA visualizers: play/pause, prev/next, speed, reset. */
export function useStepPlayer<T>(initial: T[] = []) {
  const [steps, setStepsState] = useState<T[]>(initial);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // steps per second multiplier
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const last = Math.max(0, steps.length - 1);

  /** Load new steps. autoplay starts playing from step 0. */
  const load = useCallback((s: T[], autoplay = true) => {
    setStepsState(s);
    setIndex(0);
    setPlaying(autoplay && s.length > 1);
  }, []);

  const next = useCallback(() => setIndex((i) => Math.min(i + 1, Math.max(0, steps.length - 1))), [steps.length]);
  const prev = useCallback(() => { setPlaying(false); setIndex((i) => Math.max(0, i - 1)); }, []);
  const first = useCallback(() => { setPlaying(false); setIndex(0); }, []);
  const end = useCallback(() => { setPlaying(false); setIndex(Math.max(0, steps.length - 1)); }, [steps.length]);
  const goTo = useCallback((i: number) => { setPlaying(false); setIndex(Math.max(0, Math.min(i, steps.length - 1))); }, [steps.length]);
  const toggle = useCallback(() => {
    setPlaying((p) => {
      if (!p && index >= steps.length - 1) setIndex(0);
      return !p;
    });
  }, [index, steps.length]);
  const reset = useCallback(() => { setPlaying(false); setStepsState([]); setIndex(0); }, []);

  const isPlaying = playing && index < last;

  useEffect(() => {
    if (!isPlaying) return;
    timer.current = setTimeout(() => setIndex((i) => i + 1), 900 / speed);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [isPlaying, index, speed]);

  return { steps, index, current: steps[index] as T | undefined, playing: isPlaying, speed, setSpeed, load, next, prev, first, end, goTo, toggle, reset, atEnd: index >= last };
}

export type StepPlayer<T> = ReturnType<typeof useStepPlayer<T>>;
