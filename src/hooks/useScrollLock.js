import { useEffect } from "react";

let locks = 0;

// Stops the page scrolling behind a popup or drawer while it is open.
export default function useScrollLock(active = true) {
  useEffect(() => {
    if (!active) return;
    if (locks++ === 0) document.documentElement.style.overflow = "hidden";
    return () => {
      if (--locks === 0) document.documentElement.style.overflow = "";
    };
  }, [active]);
}
