import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://www.fabnoor.com";
const DEFAULT = "Fabnoor is a wholesale store for women's kurtis, suit sets and dresses in cotton and Dhabu prints.";

const PAGES = {
  "/": ["Fabnoor | Wholesale Kurtis, Suit Sets & Dresses", DEFAULT],
  "/collection": ["Collection | Fabnoor", "Browse Fabnoor's wholesale collection of kurtis, suit sets and dresses."],
  "/about": ["About Us | Fabnoor", DEFAULT],
  "/contact": ["Contact Us | Fabnoor", "Get in touch with Fabnoor for wholesale orders and enquiries."],
  "/delivery": ["Delivery Information | Fabnoor", "How Fabnoor delivers wholesale orders."],
  "/returns": ["Returns | Fabnoor", "Fabnoor's return policy."],
  "/faq": ["FAQ | Fabnoor", "Common questions about ordering from Fabnoor."],
  "/privacy-policy": ["Privacy Policy | Fabnoor", "How Fabnoor handles your data."],
  "/terms": ["Terms & Conditions | Fabnoor", "Terms for shopping with Fabnoor."],
};

const PageMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const [title, description] = PAGES[pathname] || ["Fabnoor", DEFAULT];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + pathname);
  }, [pathname]);

  return null;
};

export default PageMeta;
