import { useEffect, useRef, useState } from "react";

/**
 * Animates a numeric counter (supports integers and decimals like 4.9)
 * once the target element scrolls into view.
 */
export function useCountUp(target, { duration = 1600, decimals = 0 } = {}) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setValue(target);
      return;
    }

    const node = ref.current;
    if (!node) return;

    let frameId;
    const startAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Smooth ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        setValue(Number(current.toFixed(decimals)));

        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };

      frameId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.unobserve(node);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target, duration, decimals]);

  return {
    ref,
    displayValue: decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString(),
  };
}