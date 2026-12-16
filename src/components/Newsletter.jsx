import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink, DEALER_MESSAGE } from "../utils/whatsapp";

// Invitation for new dealers (opens a WhatsApp chat)
const Newsletter = () => (
  <section className="my-10 md:my-16 rounded-xl bg-primary text-white text-center px-6 py-12 md:py-16">
    <p className="text-[11px] md:text-xs tracking-[0.3em] uppercase text-gold font-semibold">For shops and resellers</p>
    <h2 className="mt-2 font-serif font-semibold text-3xl md:text-5xl">Become a Fabnoor Dealer</h2>
    <p className="mt-3 max-w-xl mx-auto text-sm md:text-base text-white/80">Tell us about your shop and we will share wholesale details on WhatsApp.</p>
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      <a href={whatsappLink(DEALER_MESSAGE)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-3 rounded-sm bg-ivory text-primary text-xs md:text-sm font-semibold tracking-widest uppercase hover:bg-white">
        <FaWhatsapp size={16} /> Enquire on WhatsApp
      </a>
      <Link to="/contact" className="px-7 py-3 rounded-sm border border-white/60 text-xs md:text-sm font-semibold tracking-widest uppercase hover:bg-white/10">
        Contact us
      </Link>
    </div>
  </section>
);

export default Newsletter;
