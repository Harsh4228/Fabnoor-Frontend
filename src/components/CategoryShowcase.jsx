import { useMemo, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import axios from "axios";
import { optimized } from "../utils/image";
import ScrollRow from "./ScrollRow";

const CategoryShowcase = () => {
  const [categoriesData, setCategoriesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Fetch official categories (sorted by sequence)
        const metadataRes = await axios.get(`${backendUrl}/api/product/metadata`);
        const officialCategories = metadataRes.data.success ? metadataRes.data.categories : [];

        // 2. Fetch products to check existence and get images
        const productsRes = await axios.get(`${backendUrl}/api/product/list`, {
          params: { limit: 100 },
        });
        const products = productsRes.data.success ? productsRes.data.products : [];

        // 3. Map products to their categories
        const categoryProductMap = {};
        products.forEach(p => {
          if (!p.category) return;
          const list = Array.isArray(p.category) ? p.category : [p.category];
          list.forEach(cat => {
            if (!categoryProductMap[cat]) {
              categoryProductMap[cat] = p?.variants?.[0]?.images?.[0] || assets.logo;
            }
          });
        });

        // 4. Build final list using official categories (preserving sequence order)
        const finalCategories = officialCategories
          .filter(catObj => categoryProductMap[catObj.name]) // Only if products exist
          .map(catObj => ({
            name: catObj.name,
            // the category's own photo if uploaded, else a product's
            image: catObj.image || categoryProductMap[catObj.name]
          }));

        setCategoriesData(finalCategories);

        setCategoriesData(finalCategories);
      } catch (err) {
        console.error("Showcase fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [backendUrl]);

  // 'categories' constant replaces the old useMemo for the JSX mapping below
  const categories = categoriesData;

  if (loading) return null;

  return (
    <section className="my-4 md:my-6 py-3 md:py-4 bg-gradient-to-b from-pink-50/30 to-white">
      <div className="w-full">
        {/* Title */}
        <div className="text-center mb-3 md:mb-4 px-2">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="h-px w-6 md:w-10 bg-gradient-to-r from-transparent to-rose-300" />
            <h2 className="text-lg md:text-xl lg:text-2xl font-serif text-gray-900">
              SHOP BY <span className="text-rose-500">CATEGORY</span>
            </h2>
            <div className="h-px w-6 md:w-10 bg-gradient-to-l from-transparent to-rose-300" />
          </div>
          <p className="text-xs text-gray-600 max-w-2xl mx-auto">
            Explore our curated collections designed for every occasion
          </p>
        </div>

        {/* Categories */}
        <ScrollRow className="gap-2 md:gap-3 pb-2 px-2">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => navigate(`/collection?category=${cat.name}`)}
              className="min-w-[80px] md:min-w-[96px] text-center cursor-pointer group"
            >
              {/* Image */}
              <div className="relative mx-auto mb-2">
                {/* Glow */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-rose-200 to-pink-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-105 blur-md" />

                {/* Small Square Card */}
                <div className="relative w-20 md:w-24 mx-auto rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 group-hover:border-rose-300 transition-all duration-300 shadow-sm group-hover:shadow-md aspect-[3/4]">
                  <img
                    src={optimized(cat.image, 500)} loading="lazy"
                    alt={cat.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Small Arrow Icon */}
                <div className="absolute bottom-1 right-1 w-5 h-5 bg-rose-500 rounded-md shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Name */}
              <p className="text-xs md:text-sm font-medium text-gray-800 group-hover:text-rose-500 transition-colors capitalize">
                {cat.name}
              </p>
            </div>
          ))}
        </ScrollRow>
      </div>

      {/* Hide scrollbar */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default CategoryShowcase;
