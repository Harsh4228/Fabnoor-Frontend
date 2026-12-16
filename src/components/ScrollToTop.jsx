import { useEffect, useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const positions = new Map(); // history entry -> scroll position

// New pages start at the top; going back returns to where you were.
const ScrollToTop = () => {
  const { pathname, key } = useLocation();
  const type = useNavigationType();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  // A layout effect, so it is detached before the next page can move the scroll
  useLayoutEffect(() => {
    const save = () => positions.set(key, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [key]);

  useLayoutEffect(() => {
    const target = type === "POP" ? positions.get(key) || 0 : 0;
    window.scrollTo({ top: target, behavior: "instant" });
    if (!target) return;

    // Content arrives after the route does and shifts the page, so hold the
    // position for a few seconds or until the visitor touches anything.
    let frame;
    const stopAt = Date.now() + 3000;
    const hold = () => {
      if (Math.abs(window.scrollY - target) > 2) {
        window.scrollTo({ top: target, behavior: "instant" });
      }
      if (Date.now() < stopAt) frame = requestAnimationFrame(hold);
    };
    hold();
    const inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
    const cancel = () => cancelAnimationFrame(frame);
    inputs.forEach((e) => window.addEventListener(e, cancel, { passive: true }));
    return () => {
      cancel();
      inputs.forEach((e) => window.removeEventListener(e, cancel));
    };
    // only a change of page should move the scroll position
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
};

export default ScrollToTop;
