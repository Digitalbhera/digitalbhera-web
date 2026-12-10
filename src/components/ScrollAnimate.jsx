import React, { useEffect, useRef, useState } from "react";

const INITIAL_CLASSES = {
  "fly-left": "-translate-x-10 opacity-0",
  "fly-right": "translate-x-10 opacity-0",
  "fly-up": "translate-y-8 opacity-0",
  "zoom-in": "scale-95 opacity-0",
  fade: "opacity-0",
};

export default function ScrollAnimate({
  children,
  variant = "fly-up",
  delay = 0,
  className = "",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenStyle = INITIAL_CLASSES[variant] || INITIAL_CLASSES["fly-up"];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-all duration-700 ease-out will-change-transform ${
        visible ? "translate-x-0 translate-y-0 scale-100 opacity-100" : hiddenStyle
      } ${className}`}
    >
      {children}
    </div>
  );
}