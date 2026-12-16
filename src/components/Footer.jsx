
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="mt-10 md:mt-16 bg-ivory-dark">
      <div className="print-border" />
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        {/* ================= TOP SECTION ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-sm">
          {/* LOGO + ABOUT */}
          <div>
            <img
              src={assets.logo}
              alt="Fabnoor Logo"
              className="mb-5 w-28 md:w-32 h-auto"
            />
            <p className="text-gray-600 leading-relaxed text-sm">
              Wholesale kurtis, suit sets and dresses in cotton and Dhabu prints, from Surat.
            </p>
            {/* Social Media Icons */}
            <div className="flex gap-4 mt-6">
              <a href="https://www.instagram.com/fabnoor.in?igsh=OXRqMm02OXNmZ2Nx" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-rose-100 hover:bg-rose-500 text-rose-500 hover:text-white rounded-full flex items-center justify-center transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* COMPANY */}
          <div>
            <p className="font-serif font-semibold text-xl text-primary mb-4 md:mb-5">Company</p>
            <ul className="flex flex-col gap-2.5 text-gray-600">
              <li>
                <Link to="/" className="hover:text-rose-500 transition-colors inline-flex items-center gap-2">
                  <span className="w-1 h-1 bg-rose-400 rounded-full"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-rose-500 transition-colors inline-flex items-center gap-2">
                  <span className="w-1 h-1 bg-rose-400 rounded-full"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/delivery" className="hover:text-rose-500 transition-colors inline-flex items-center gap-2">
                  <span className="w-1 h-1 bg-rose-400 rounded-full"></span>
                  Delivery Information
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-rose-500 transition-colors inline-flex items-center gap-2">
                  <span className="w-1 h-1 bg-rose-400 rounded-full"></span>
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <p className="font-serif font-semibold text-xl text-primary mb-4 md:mb-5">Support</p>
            <ul className="flex flex-col gap-2.5 text-gray-600">
              <li>
                <Link to="/contact" className="hover:text-rose-500 transition-colors inline-flex items-center gap-2">
                  <span className="w-1 h-1 bg-rose-400 rounded-full"></span>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-rose-500 transition-colors inline-flex items-center gap-2">
                  <span className="w-1 h-1 bg-rose-400 rounded-full"></span>
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-rose-500 transition-colors inline-flex items-center gap-2">
                  <span className="w-1 h-1 bg-rose-400 rounded-full"></span>
                  Return & Refund
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-rose-500 transition-colors inline-flex items-center gap-2">
                  <span className="w-1 h-1 bg-rose-400 rounded-full"></span>
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <p className="font-serif font-semibold text-xl text-primary mb-4 md:mb-5">Get in Touch</p>
            <ul className="flex flex-col gap-3 text-gray-600 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-rose-500">📞</span>
                <a href="tel:+919274703338" className="hover:text-rose-500 transition-colors">+91 9274703338</a>
                <span className="text-rose-500 ml-2">📞</span>
                <a href="tel:+919274713338" className="hover:text-rose-500 transition-colors">+91 9274713338</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-rose-500">✉️</span>
                <a href="mailto:support@fabnoor.com" className="hover:text-rose-500 transition-colors">support@fabnoor.com</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-rose-500">📍</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Maruti+Fashion+9-Balaji+Society,+Maruti+Chowk,+Hirabaugh,+Surat,+Gujarat+395006,+India"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  9 Balaji Society,
                  Maruti Chowk, Hirabaugh,
                  Surat, Gujarat 395006, India
                </a>
              </li>
            </ul>
          </div>
        </div>
        {/* ================= BOTTOM SECTION ================= */}
        <div className="border-t border-gray-200 mt-10 md:mt-12 pt-6 md:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs md:text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Fabnoor.com — All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="hover:text-rose-500 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-rose-500 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;