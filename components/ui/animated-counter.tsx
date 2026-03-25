"use client";

import { useEffect, useState } from "react";

type AnimatedCounterProps = {
  value: number;
  isActive?: boolean;
  duration?: number;
  formatter?: (value: number) => string;
  className?: string;
};

export function AnimatedCounter({
  value,
  isActive = true,
  duration = 1200,
  formatter = (nextValue) => Math.round(nextValue).toString(),
  className,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(isActive ? 0 : value);

  useEffect(() => {
    if (!isActive) {
      setDisplayValue(0);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();

    const tick = (timestamp: number) => {
      const progress = Math.min((timestamp - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [duration, isActive, value]);

  return <span className={className}>{formatter(displayValue)}</span>;
}

