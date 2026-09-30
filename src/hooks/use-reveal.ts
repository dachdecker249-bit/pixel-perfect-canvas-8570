import { useEffect, useRef, useState } from "react";

/**
 * Dezentes Einblenden beim Scrollen.
 * Gibt eine ref und ein Flag zurück; Klassen kommen aus dem Design-System.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options?: { threshold?: number; once?: boolean },
) {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            if (options?.once !== false) observer.unobserve(entry.target);
          }
        }
      },
      { threshold: options?.threshold ?? 0.15, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options?.threshold, options?.once]);

  return { ref, shown };
}
