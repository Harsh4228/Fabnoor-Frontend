import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

// A swipeable row. Mouse users get arrow buttons when there is more to see.
const ScrollRow = ({ children, className = "" }) => {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ left: false, right: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update, children]);

  const move = (direction) =>
    ref.current.scrollBy({ left: direction * ref.current.clientWidth * 0.8, behavior: "smooth" });

  const arrow = "hidden [@media(hover:hover)]:flex absolute top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center rounded-full bg-white shadow-md text-xl text-gray-700 hover:text-rose-500";

  return (
    <div className="relative">
      <div ref={ref} onScroll={update} className={`flex overflow-x-auto scrollbar-hide overscroll-x-contain ${className}`}>
        {children}
      </div>
      {edge.left && (
        <button type="button" aria-label="Scroll left" onClick={() => move(-1)} className={`${arrow} left-0`}>‹</button>
      )}
      {edge.right && (
        <button type="button" aria-label="Scroll right" onClick={() => move(1)} className={`${arrow} right-0`}>›</button>
      )}
    </div>
  );
};

ScrollRow.propTypes = { children: PropTypes.node, className: PropTypes.string };

export default ScrollRow;
