import { useEffect, useRef } from "react";

/**
 * Meniru perilaku versi lama: setelah pindah layar, heading difokuskan
 * secara programatik agar pembaca layar mengumumkan layar baru.
 */
export function useHeadingFocus(delay = 80) {
  const headingRef = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const heading = headingRef.current;
      if (!heading) {
        return;
      }

      try {
        heading.focus({ preventScroll: true });
      } catch (error) {
        heading.focus();
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [delay]);

  return headingRef;
}
