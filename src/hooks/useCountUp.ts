"use client";

import { useState, useEffect, useRef } from "react";

interface UseCountUpOptions {
  end: number;
  start?: number;
  duration?: number; // em ms
  delay?: number; // delay antes de começar
  enabled?: boolean; // controla quando começar
}

/**
 * Hook para animação de contagem de números
 * Começa em 0 (ou start) e vai até o valor final (end)
 */
export function useCountUp({
  end,
  start = 0,
  duration = 2000,
  delay = 0,
  enabled = true,
}: UseCountUpOptions): number {
  const [count, setCount] = useState(start);
  const countRef = useRef(start);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      setCount(start);
      return;
    }

    const timeout = setTimeout(() => {
      const animate = (timestamp: number) => {
        if (startTimeRef.current === null) {
          startTimeRef.current = timestamp;
        }

        const elapsed = timestamp - startTimeRef.current;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (ease-out)
        const easeOutProgress = 1 - Math.pow(1 - progress, 3);

        const currentValue = Math.floor(start + (end - start) * easeOutProgress);

        if (currentValue !== countRef.current) {
          countRef.current = currentValue;
          setCount(currentValue);
        }

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timeout);
      startTimeRef.current = null;
    };
  }, [end, start, duration, delay, enabled]);

  return count;
}
