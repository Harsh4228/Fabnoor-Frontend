import { lazy, Suspense, useCallback, useRef, useState } from "react";
import PropTypes from "prop-types";
import { optimized } from "../utils/image";

const PhotoViewer = lazy(() => import("./PhotoViewer"));

// Native scrolling gives the same swipe feel as the rest of the phone.
const ProductGallery = ({ images, alt, placeholder, children }) => {
  const slides = images.length ? images : [placeholder];
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const go = (i, behavior = "smooth") => {
    const el = track.current;
    const next = (i + slides.length) % slides.length;
    el?.scrollTo({ left: next * el.clientWidth, behavior });
  };

  const onScroll = () => {
    const el = track.current;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  // desktop: magnify the spot under the mouse
  const magnify = (e) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const img = e.currentTarget.firstChild;
    img.style.transformOrigin = `${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`;
    img.style.transform = "scale(2)";
  };
  const reset = (e) => {
    e.currentTarget.firstChild.style.transform = "";
  };

  const close = useCallback(() => setOpen(false), []);
  const view = useCallback((i) => {
    setIndex(i);
    const el = track.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: "instant" });
  }, []);

  const arrow = "hidden [@media(hover:hover)]:flex absolute top-1/2 -translate-y-1/2 z-20 w-9 h-9 items-center justify-center rounded-full bg-white/85 shadow text-xl text-gray-700 hover:bg-white";

  return (
    <>
      <div className="relative rounded-2xl overflow-hidden bg-white shadow-lg" style={{ aspectRatio: "3/4" }}>
        <div
          ref={track}
          onScroll={onScroll}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(index + 1);
            if (e.key === "ArrowLeft") go(index - 1);
          }}
          className="flex h-full overflow-x-auto snap-x snap-mandatory overscroll-x-contain scrollbar-hide"
        >
          {slides.map((src, i) => (
            <button
              type="button"
              key={src + i}
              aria-label={`View photo ${i + 1} of ${slides.length}`}
              onClick={(e) => {
                reset(e);
                setOpen(true);
              }}
              onPointerMove={magnify}
              onPointerLeave={reset}
              className="relative flex-none w-full h-full snap-center snap-always overflow-hidden cursor-zoom-in"
            >
              <img
                src={optimized(src, 1000)}
                alt={alt}
                loading={i === 0 ? "eager" : "lazy"}
                draggable="false"
                className="w-full h-full object-contain transition-transform duration-150 ease-out"
              />
            </button>
          ))}
        </div>

        {children}

        {slides.length > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => go(index - 1)} className={`${arrow} left-2`}>‹</button>
            <button type="button" aria-label="Next photo" onClick={() => go(index + 1)} className={`${arrow} right-2`}>›</button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 pointer-events-none">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 shadow ${index === i ? "w-5 bg-white" : "w-2 bg-white/60"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {slides.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
          {slides.map((src, i) => (
            <button
              type="button"
              key={src + i}
              aria-label={`Photo ${i + 1}`}
              onClick={() => go(i)}
              className={`flex-shrink-0 w-14 rounded-lg overflow-hidden border-2 transition-all ${index === i ? "border-pink-400 shadow-sm" : "border-gray-200 hover:border-gray-300"}`}
              style={{ aspectRatio: "3/4" }}
            >
              <img src={optimized(src, 200)} loading="lazy" alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {open && (
        <Suspense fallback={null}>
          <PhotoViewer images={slides} index={index} onClose={close} onView={view} alt={alt} />
        </Suspense>
      )}
    </>
  );
};

ProductGallery.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  alt: PropTypes.string,
  placeholder: PropTypes.string,
  children: PropTypes.node,
};

export default ProductGallery;
