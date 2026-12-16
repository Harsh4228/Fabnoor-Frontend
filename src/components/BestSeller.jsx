import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import { getPerPiecePrice, formatNumber, getPackPrice } from "../utils/price";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";
import axios from "axios";

const BestSeller = () => {
  const { getProductDiscount, addProductsToCache } = useContext(ShopContext);
  const [bestSellers, setBestSellers] = useState([]);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/product/list`, {
          params: { bestseller: "true", limit: 6 }
        });
        if (data.success && data.products) {
          setBestSellers(data.products);
          addProductsToCache(data.products);
        }
      } catch (err) {
        console.error("Bestseller fetch error", err);
      }
    };
    fetchBestSellers();
  }, [backendUrl]);

  const getImage = (p) =>
    p?.variants?.[0]?.images?.[0] || assets.placeholder_image;



  if (!bestSellers.length) return null;

  return (
    <section className="py-10 md:py-16">
      <SectionHeading eyebrow="Most loved" title="Best Sellers" />

      {/* Products Grid */}
      <div className="container mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6 max-w-7xl mx-auto">
          {bestSellers.flatMap((item) =>
            (item.variants || []).map((variant) => {
              const variantImage = variant.images?.[0] || assets.placeholder_image;
              const linkTo = `/product/${item._id}?color=${encodeURIComponent(variant.color || "")}&code=${encodeURIComponent(variant.code || "")}`;
              return (
                <ProductCard
                  key={`${item._id}-${variant.code || variant.color}`}
                  item={item}
                  variant={variant}
                  tag="BESTSELLER"
                />
              );
            })
          )}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10 md:mt-12">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-sm border border-primary text-primary hover:bg-primary hover:text-white text-xs md:text-sm font-semibold tracking-widest uppercase transition-colors"
          >
            <span>View all collection</span>
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSeller;