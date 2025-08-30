import React, { useState } from "react";
import "./index.css";

import productsData from "./data.js";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("relevance");
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState("");

  // 👉 directly use productsData
  const products = productsData;

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  function filteredProducts() {
    let out = products.filter((p) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        q === "" ||
        p.title.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q);
      const matchesCat = category === "All" || p.category === category;
      return matchesQuery && matchesCat;
    });

    if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
    else if (sort === "rating") out.sort((a, b) => b.rating - a.rating);

    return out;
  }

  function addToCart(product) {
    setCart((c) => [...c, product]);
    setToast(`${product.title} added to cart`);
    setTimeout(() => setToast(""), 2200);
  }

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-6xl mx-auto mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h1 className="text-2xl font-extrabold">Hedamo — Product Cards</h1>
          <div className="inline-flex items-center gap-3">
            <div className="text-sm">
              Cart: <strong>{cart.length}</strong>
            </div>
            <button
              className="px-3 py-1 rounded bg-indigo-600 text-white text-sm"
              onClick={() => {
                setCart([]);
                setToast("Cart cleared");
                setTimeout(() => setToast(""), 1300);
              }}
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* testing Tailwind styles */}
        <h1 className="text-9xl font-bold text-red-500">Hello Tailwind</h1>
        <div className="flex justify-center items-center h-screen bg-gray-900">
          <h1 className="text-1xl font text-green-500">Hello Tailwind 🚀</h1>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            aria-label="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or description..."
            className="sm:col-span-2 p-2 rounded border"
          />
          <div className="flex gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="p-2 rounded border"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="p-2 rounded border"
            >
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts().map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onView={() => setSelected(p)}
              onAdd={() => addToCart(p)}
            />
          ))}
        </section>

        {filteredProducts().length === 0 && (
          <div className="mt-8 text-center text-gray-600">
            No products match your search/filters.
          </div>
        )}
      </main>

      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          onAdd={() => addToCart(selected)}
        />
      )}

      {toast && (
        <div className="fixed right-4 bottom-6 bg-black text-white px-4 py-2 rounded shadow">
          {toast}
        </div>
      )}

      <footer className="max-w-6xl mx-auto mt-12 text-sm text-gray-500">
        Built as a Hedamo assignment sample — replace productsData with your real
        API feed.
      </footer>
    </div>
  );
}
