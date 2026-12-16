import { useMemo, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import axios from "axios";
import { optimized } from "../utils/image";
import ScrollRow from "./ScrollRow";
import SectionHeading from "./SectionHeading";

const CategoryShowcase = () => {
  const [categoriesData, setCategoriesData] = useState([]);
  const [fabrics, setFabrics] = useState([]);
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

        // fabrics that have at least one product, with a photo of each
        const byFabric = {};
        products.forEach((p) => {
          [].concat(p.subCategory || []).forEach((name) => {
            byFabric[name] = byFabric[name] || p?.variants?.[0]?.images?.[0] || assets.logo;
          });
        });
        setFabrics(Object.entries(byFabric).map(([name, image]) => ({ name, image })));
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
    <>
      <section className="py-10 md:py-16">
        <SectionHeading eyebrow="Our collections" title="Shop by Category" />
        <ScrollRow className="gap-3 md:gap-5 pb-2 snap-x [&>*:first-child]:ml-auto [&>*:last-child]:mr-auto">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.name}
              onClick={() => navigate(`/collection?category=${encodeURIComponent(cat.name)}`)}
              className="group relative flex-none snap-start w-[44vw] sm:w-52 lg:w-64 aspect-[3/4] overflow-hidden rounded-t-full rounded-b-lg border border-gold/40 bg-ivory-dark"
            >
              <img src={optimized(cat.image, 600)} loading="lazy" alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 pt-16 pb-3 px-2 bg-gradient-to-t from-maroon-dark/90 to-transparent text-white font-serif font-semibold text-lg md:text-2xl capitalize">
                {cat.name}
              </span>
            </button>
          ))}
        </ScrollRow>
      </section>

      {fabrics.length > 1 && (
        <section className="py-8 md:py-12 -mx-4 sm:-mx-6 px-4 bg-ivory-dark">
          <SectionHeading eyebrow="Know your cloth" title="Shop by Fabric" />
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {fabrics.map((fabric) => (
              <button
                type="button"
                key={fabric.name}
                onClick={() => navigate(`/collection?subCategory=${encodeURIComponent(fabric.name)}`)}
                className="group flex flex-col items-center gap-3"
              >
                <span className="block w-28 h-28 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-gold/60 p-1 bg-ivory">
                  <img src={optimized(fabric.image, 400)} loading="lazy" alt="" className="w-full h-full rounded-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span className="font-serif font-semibold text-lg md:text-xl text-maroon">{fabric.name}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default CategoryShowcase;
