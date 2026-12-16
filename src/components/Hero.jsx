import { assets } from "../assets/assets";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { optimized } from "../utils/image";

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
    <div
      className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-white"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="w-full h-[60vw] sm:h-[400px] md:h-[520px] relative">
        <div
          ref={track}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex h-full overflow-x-auto snap-x snap-mandatory overscroll-x-contain scrollbar-hide"
        >
          {slides.map((src, i) => (
            <img
              key={i}
              src={optimized(src, 1600)}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              alt="Fabnoor wholesale collection"
              draggable="false"
              className="flex-none w-full h-full snap-center snap-always object-contain md:object-cover md:object-top"
            />
          ))}
        </div>

        {/* left/right arrows */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white"
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white"
          aria-label="Next slide"
        >
          ›
        </button>

        {/* simple indicators */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-6 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === index ? "bg-white" : "bg-white/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default Hero;
