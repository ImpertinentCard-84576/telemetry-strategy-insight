import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref + flag that flips to true once the element is near the
 * viewport. Used to defer mounting heavy, below-the-fold widgets (charts)
 * without changing their rendered size — placeholders reserve the exact
 * dimensions so CLS stays at zero.
 */
export function useNearViewport<T extends HTMLElement = HTMLDivElement>(rootMargin = "300px") {
  const ref = useRef<T | null>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, rootMargin]);

  return { ref, near };
}
