// App.jsx
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SearchBar from "./components/SearchBar";
import WhatsAppChat from "./components/WhatsAppChat";
import { ToastContainer } from "react-toastify";

// Pages
import Home from "./pages/Home";
import CartDrawer from "./components/CartDrawer";
import PageMeta from "./components/PageMeta";

// Loaded on demand so the first visit only downloads what it shows
const Collection = lazy(() => import("./pages/Collection"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Product = lazy(() => import("./pages/Product"));
const Cart = lazy(() => import("./pages/Cart"));
const Login = lazy(() => import("./pages/Login"));
const PlaceOrder = lazy(() => import("./pages/PlaceOrder"));
const Order = lazy(() => import("./pages/Order"));
const Verify = lazy(() => import("./pages/Verify"));
const Profile = lazy(() => import("./pages/Profile"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Delivery = lazy(() => import("./pages/Delivery"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Returns = lazy(() => import("./pages/Returns"));
const Terms = lazy(() => import("./pages/Terms"));

// 🔥 NEW STATIC PAGES

const App = () => {
  return (
    <>
      <ScrollToTop />
      <PageMeta />
      <ToastContainer />

      <Navbar />
      <CartDrawer />

      <div className="w-full px-4 sm:px-6">
        <SearchBar />

        <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/place-order" element={<PlaceOrder />} />
          <Route path="/order" element={<Order />} />
          {/* Backwards-compat redirect for older routes */}
          <Route path="/orders" element={<Navigate to="/order" replace />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/wishlist" element={<Wishlist />} />

          {/* 🔥 STATIC */}
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
        </Suspense>

        <WhatsAppChat />
      </div>

      <Footer />
    </>
  );
};

export default App;
