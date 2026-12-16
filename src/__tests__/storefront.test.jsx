import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, it, expect, vi, afterEach } from "vitest";
import axios from "axios";
import Product from "../pages/Product";
import { ShopContext } from "../context/ShopContext";
import { findVariant } from "../utils/variant";
import { optimized } from "../utils/image";

// Four colours under one design code, as in the live catalogue
const variant = (color) => ({ color, fabric: "Cotton", code: "D1", price: 200, stock: 3, sizes: ["M", "L"], images: [`${color}.jpg`] });
const product = { _id: "p1", name: "Midi Dress", description: "Soft cotton", category: ["Dresses"], subCategory: [], variants: ["Blue", "Green", "Cream"].map(variant), reviews: [] };

describe("findVariant", () => {
  it("picks the chosen colour when colours share a code", () => {
    expect(findVariant(product, "Cream", "Cotton", "D1").color).toBe("Cream");
    expect(findVariant(product, "Green", "", "D1").color).toBe("Green");
  });
});

describe("optimized", () => {
  it("resizes Cloudinary photos once and leaves other URLs alone", () => {
    const url = "https://res.cloudinary.com/x/image/upload/v1/a.jpg";
    expect(optimized(url, 300)).toContain("/upload/f_auto,q_auto,c_limit,w_300/v1/a.jpg");
    expect(optimized(optimized(url, 300), 600)).toBe(optimized(url, 300));
    expect(optimized("/logo.webp")).toBe("/logo.webp");
  });
});

describe("Product page", () => {
  afterEach(() => vi.restoreAllMocks());

  const open = (token) => {
    vi.spyOn(axios, "get").mockImplementation(async (url) => ({
      data: url.includes("/api/product/p1") ? { success: true, product } : { success: true, reviews: [], products: [] },
    }));
    const context = {
      token, currency: "₹", products: [product], wishlist: [], guestWishlist: [],
      globalDiscount: { isActive: false, lowStockThreshold: 5 },
      getProductDiscount: () => 0, addProductsToCache: () => {}, addToCart: () => {},
      addToWishlist: () => {}, removeFromWishlist: () => {}, isInWishlist: () => false,
      setShowCartDrawer: () => {}, navigate: () => {},
    };
    render(
      <ShopContext.Provider value={context}>
        <MemoryRouter initialEntries={["/product/p1?color=Cream&code=D1"]}>
          <Routes><Route path="/product/:productId" element={<Product />} /></Routes>
        </MemoryRouter>
      </ShopContext.Provider>
    );
  };

  it("hides the price until login", async () => {
    open("");
    await waitFor(() => expect(screen.getByText(/Login to see price/i)).toBeInTheDocument());
    expect(document.title).toBe("Midi Dress | Fabnoor");
    const data = JSON.parse(document.querySelector('script[type="application/ld+json"]').text);
    expect(data.name).toBe("Midi Dress");
    expect(data.offers).toBeUndefined();
  });

  it("shows the price to a logged in buyer", async () => {
    open("token");
    await waitFor(() => expect(screen.getAllByText(/200/).length).toBeGreaterThan(0));
    expect(screen.queryByText(/Login to see price/i)).toBeNull();
  });
});
