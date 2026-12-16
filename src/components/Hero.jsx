import { assets } from "../assets/assets";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { optimized } from "../utils/image";
import { Link } from "react-router-dom";
import { whatsappLink, DEALER_MESSAGE } from "../utils/whatsapp";

const Hero = ({ interval = 4000 }) => {
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  /* Fetch hero images from backend; fall back to local asset */
  useEffect(() => {
    axios
      .get(`${backendUrl}/api/hero`)
      .then(({ data }) => {
        if (data.success && data.images?.length) {
          setSlides(data.images.map((img) => img.url));
          setIndex(0);
        } else {
          setSlides([assets.Hero]);
        }
      })
      .catch(() => setSlides([assets.Hero]));
  }, [backendUrl]);

  const track = useRef(null);
  const goTo = (i) => {
    const el = track.current;
    if (!el || !slides.length) return;
    el.scrollTo({ left: ((i + slides.length) % slides.length) * el.clientWidth, behavior: "smooth" });
  };

  // advance by itself unless the visitor is using it or prefers no motion
  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) goTo(index + 1);
    }, interval);
    return () => clearInterval(timer);
  }, [interval, slides.length, paused, index]); // eslint-disable-line react-hooks/exhaustive-deps

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  return (
    <section className="relative -mx-4 sm:-mx-6 bg-ivory">
      <div className="text-center px-5 pt-7 md:pt-10">
        <p className="text-[11px] md:text-xs tracking-[0.3em] uppercase text-gold font-semibold">Wholesale ethnic wear from Surat</p>
        <h1 className="mt-2 font-serif font-semibold text-4xl md:text-6xl leading-[1.05] text-primary">
          Dressed in <em className="font-serif font-medium text-rose-500">tradition</em>
        </h1>
        <p className="mt-3 text-sm md:text-base text-stone-600">Kurtis, suit sets and dresses in cotton and Dhabu prints, for shops and resellers.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link to="/collection" className="px-7 py-3 rounded-sm bg-primary hover:bg-primary-dark text-white text-xs md:text-sm font-semibold tracking-widest uppercase transition-colors">
            View Collection
          </Link>
          <a href={whatsappLink(DEALER_MESSAGE)} target="_blank" rel="noopener noreferrer" className="px-7 py-3 rounded-sm border border-primary text-primary hover:bg-primary hover:text-white text-xs md:text-sm font-semibold tracking-widest uppercase transition-colors">
            Become a Dealer
          </a>
        </div>
      </div>

      <div
        className="relative mt-4 md:mt-6"
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        onTouchCancel={() => setPaused(false)}
      >
        <div
          ref={track}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex h-[60vw] sm:h-[400px] md:h-[500px] overflow-x-auto snap-x snap-mandatory overscroll-x-contain scrollbar-hide"
        >
          {slides.map((src, i) => (
            <div key={i} className="flex-none w-full h-full snap-center snap-always">
              <img
                src={optimized(src, 1600)}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                alt="Fabnoor wholesale collection"
                draggable="false"
                className="w-full h-full object-contain object-bottom mix-blend-multiply"
              />
            </div>
          ))}
        </div>

        {slides.length > 1 && (
          <>
            <button type="button" onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow text-primary text-xl" aria-label="Previous slide">‹</button>
            <button type="button" onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow text-primary text-xl" aria-label="Next slide">›</button>
            <div className="absolute left-1/2 -translate-x-1/2 bottom-3 flex gap-2">
              {slides.map((_, i) => (
                <button type="button" key={i} onClick={() => goTo(i)} className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-primary" : "w-2 bg-primary/40"}`} aria-label={`Go to slide ${i + 1}`} />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="print-border" />
    </section>
  );
};

export default Hero;
