"use client";

import { useEffect, useRef, useState } from "react";
import { isNumberLike } from "@/lib/utils";

interface AnimatedNumberProps {
  value: number | string;
  precision?: number;
}

export function AnimatedNumber({ value, precision = 0 }: AnimatedNumberProps) {
  const [display, setDisplay] = useState(value);
  const displayRef = useRef(value);

  useEffect(() => {
    const previous = displayRef.current;

    if (!isNumberLike(value) || !isNumberLike(previous)) {
      displayRef.current = value;
      setDisplay(value);
      return;
    }

    const from = previous;
    const to = value;
    const start = performance.now();
    const duration = 520;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = from + (to - from) * eased;
      displayRef.current = next;
      setDisplay(next);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  if (isNumberLike(display)) {
    return <>{display.toFixed(precision)}</>;
  }

  return <>{display}</>;
}
