import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FaRegHeart } from "react-icons/fa";
import ConfirmModal from "./ConfirmModal";

function Navbar() {
  const [visible, setVisible] = useState(false);
  const {
    setShowSearch,
    getCartItems,
    navigate,
    token,
    setToken,
    setCartItems,
    globalDiscount,
  } = useContext(ShopContext);

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const logout = () => {
    navigate("/login");
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
  };

  return (
    <header className="sticky top-0 z-50 bg-ivory shadow-sm">
      {!globalDiscount?.isActive && (
        <p className="bg-primary text-ivory text-center text-[11px] md:text-xs tracking-widest uppercase py-1.5 px-3">
          Wholesale only · Kurtis, suit sets &amp; dresses
        </p>
      )}
      {/* ================= TOP ANNOUNCEMENT BAR ================= */}
      {globalDiscount?.isActive && (
        <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white text-sm py-2.5 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee font-semibold tracking-wide">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="px-8">
                🎉 STORE-WIDE {globalDiscount.discountPercentage}% OFF — Limited Time! &nbsp;·&nbsp; Shop Now &amp; Save {globalDiscount.discountPercentage}% on Everything &nbsp;·&nbsp; Use Code Not Required — Discount Applied Automatically ✨
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ================= LOGO + ICONS ================= */}
      <div className="border-b border-gold/20">
        <div className="flex items-center justify-between py-1 px-4 md:px-10 max-w-7xl mx-auto">

          {/* HAMBURGER — LEFT (mobile only) */}
          <button
            onClick={() => setVisible(true)}
            className="sm:hidden hover:text-rose-500 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Desktop spacer */}
          <div className="w-1/3 hidden md:block" />

          {/* LOGO */}
          <Link to="/" className="flex-1 md:w-1/3 flex justify-center">
            <img
              src={assets.logo}
              className="h-16 md:h-20 w-auto transition-transform hover:scale-105"
              alt="Fabnoor Logo"
            />
          </Link>

          {/* ICONS — RIGHT */}
          <div className="flex justify-end items-center gap-4 md:gap-6 md:w-1/3">
            <img
              onClick={() => {
                setShowSearch(true);
                navigate("/collection");
              }}
              src={assets.search_icon}
              className="w-5 cursor-pointer hover:opacity-70"
              alt="Search"
            />

            {/* Wishlist – logged-in only */}
            {token && (
            <Link to="/wishlist">
              <FaRegHeart size={22} />
            </Link>
            )}

            {/* Cart – logged-in only */}
            {token && (
            <Link to="/cart" className="relative">
              <img src={assets.cart_icon} className="w-5" alt="Cart" />
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                {getCartItems()}
              </span>
            </Link>
            )}
          </div>
        </div>
      </div>

      {/* ================= DESKTOP MENU ================= */}
      <nav className="hidden sm:block border-b border-gold/30">
        <ul className="flex justify-center gap-10 py-3 text-xs font-semibold tracking-[0.18em] text-stone-700">

          {["Home", "Collection", "About", "Contact"].map((item) => (
            <NavLink
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className={({ isActive }) =>
                `relative group ${isActive ? "text-rose-500" : ""}`
              }
            >
              {item.toUpperCase()}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose-500 transition-all group-hover:w-full" />
            </NavLink>
          ))}

          {token && ["order", "profile"].map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              className={({ isActive }) =>
                `relative group ${isActive ? "text-rose-500" : ""}`
              }
            >
              {item.toUpperCase()}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose-500 transition-all group-hover:w-full" />
            </NavLink>
          ))}

          {token ? (
            <button
              className={`relative group`}
              onClick={() => setShowLogoutModal(true)}
            >
              LOGOUT
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose-500 transition-all group-hover:w-full" />
            </button>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `relative group ${isActive ? "text-rose-500" : ""}`
              }
            >
              LOGIN
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose-500 transition-all group-hover:w-full" />
            </NavLink>
          )}

        </ul>
      </nav>

      {/* ================= MOBILE SIDEBAR — LEFT (FIXED) ================= */}
      <div
        className={`sm:hidden fixed top-0 left-0 bottom-0 w-64 bg-white shadow-2xl transform transition-transform duration-300 z-50 ${visible ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex justify-between items-center p-5 border-b">
          <h3 className="text-lg font-semibold">Menu</h3>
          <button onClick={() => setVisible(false)}>✕</button>
        </div>

        <ul className="flex flex-col p-5 space-y-1">
          {["Home", "Collection", "About", "Contact"].map((item) => (
            <NavLink
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              onClick={() => setVisible(false)}
              className="py-3 px-4 rounded-lg hover:bg-pink-50"
            >
              {item.toUpperCase()}
            </NavLink>
          ))}

          {token && ["order", "profile"].map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              onClick={() => setVisible(false)}
              className="py-3 px-4 rounded-lg hover:bg-pink-50"
            >
              {item.toUpperCase()}
            </NavLink>
          ))}

          {token ? (
            <button
              onClick={() => {
                setVisible(false);
                setShowLogoutModal(true);
              }}
              className="py-3 px-4 text-left rounded-lg hover:bg-pink-50 "
            >
              LOGOUT
            </button>
          ) : (
            <NavLink
              to="/login"
              onClick={() => setVisible(false)}
              className="py-3 px-4 rounded-lg hover:bg-pink-50"
            >
              LOGIN
            </NavLink>
          )}
        </ul>
      </div>

      {/* OVERLAY */}
      {visible && (
        <div
          onClick={() => setVisible(false)}
          className="sm:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        />
      )}

      {/* LOGOUT CONFIRMATION MODAL */}
      <ConfirmModal
        open={showLogoutModal}
        title="Logout"
        message="Are you sure you want to logout?"
        onConfirm={() => { logout(); setShowLogoutModal(false); }}
        onCancel={() => setShowLogoutModal(false)}
        confirmText="Yes, Logout"
        cancelText="Stay Logged In"
      />

      {/* MARQUEE */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </header>
  );
}

export default Navbar;
