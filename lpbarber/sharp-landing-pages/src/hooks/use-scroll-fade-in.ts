import { useEffect, useRef } from "react";

/** Hook que observa elementos com classe .fade-in-section e adiciona .visible ao entrar na viewport */
export function useScrollFadeIn() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll(".fade-in-section");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return containerRef;
}
