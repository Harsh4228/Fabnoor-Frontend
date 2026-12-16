import { Link } from "react-router-dom";
import SectionHeading from "./SectionHeading";

const icon = (d) => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const points = [
  { title: "Set Packs", text: "Made for shops and resellers who buy in sets.", d: "M3 8l9-5 9 5-9 5-9-5zm0 4l9 5 9-5M3 16l9 5 9-5" },
  { title: "Cotton & Dhabu", text: "Comfortable fabrics with traditional prints.", d: "M12 3v18M3 12h18M6 6l12 12M18 6L6 18" },
  { title: "From Surat", text: "Sent to you from India's textile city.", d: "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zm10 0a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z" },
  { title: "WhatsApp Support", text: "Ask about any design before you order.", d: "M21 12a9 9 0 01-13.4 7.9L3 21l1.2-4.4A9 9 0 1121 12z" },
];

const Ourpolicy = () => (
  <section className="py-10 md:py-16">
    <SectionHeading eyebrow="Why Fabnoor" title="Made for Your Shop" />
    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
      {points.map((point) => (
        <div key={point.title} className="text-center px-3 py-6 rounded-lg border border-gold/30 bg-white/60">
          <div className="text-primary flex justify-center mb-3">{icon(point.d)}</div>
          <p className="font-serif font-semibold text-lg md:text-xl text-primary">{point.title}</p>
          <p className="mt-1 text-xs md:text-sm text-stone-600">{point.text}</p>
        </div>
      ))}
    </div>
    <p className="text-center mt-6 text-sm">
      <Link to="/returns" className="underline underline-offset-4 text-stone-600 hover:text-primary">Returns and exchange policy</Link>
    </p>
  </section>
);

export default Ourpolicy;
