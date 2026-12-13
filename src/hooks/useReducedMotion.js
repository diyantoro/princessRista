import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia(QUERY).matches
  );

  useEffect(() => {
    const motionQuery = window.matchMedia(QUERY);
    const handleChange = (event) => setReducedMotion(event.matches);

    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", handleChange);
      return () => motionQuery.removeEventListener("change", handleChange);
    }

    motionQuery.addListener(handleChange);
    return () => motionQuery.removeListener(handleChange);
  }, []);

  return reducedMotion;
}
