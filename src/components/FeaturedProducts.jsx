import { useMemo, useState, useEffect } from "react";
import { FaSearch, FaFilter } from "react-icons/fa";
import { products, categories } from "../data/products";
import ProductCard from "./ProductCard";

const SORT_OPTIONS = [
  { value: "default", label: "Sort: Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Rating: High to Low" },
];

export default function FeaturedProducts({ searchQuery, activeCategory, onCategoryChange }) {
  const [localQuery, setLocalQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    if (searchQuery !== undefined) setLocalQuery(searchQuery);
  }, [searchQuery]);

  const categoryNames = ["All", ...categories.map((c) => c.name)];

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeCategory && activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (localQuery.trim()) {
      const q = localQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, localQuery, sortBy]);

  return (
    <section id="products" className="section-py container-px bg-white">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
        <div className="max-w-xl">
          <span className="eyebrow mb-3">Catalog</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-900">
            Featured Products
          </h2>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 border border-pine-200 rounded-full px-4 py-2.5 w-full sm:w-72">
          <FaSearch className="text-ink-300 text-sm" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Search products..."
            className="flex-1 outline-none text-sm bg-transparent"
          />
        </div>
      </div>

      {/* Filters row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {categoryNames.map((name) => (
            <button
              key={name}
              onClick={() => onCategoryChange?.(name)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                (activeCategory || "All") === name
                  ? "bg-pine-500 text-white border-pine-500"
                  : "bg-white text-ink-700 border-pine-100 hover:border-pine-300"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <FaFilter className="text-ink-300 text-sm" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm border border-pine-100 rounded-full px-3 py-2 outline-none bg-white text-ink-700"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-ink-500">
          <p className="font-display font-semibold text-lg text-ink-900 mb-1">
            No products found
          </p>
          <p className="text-sm">Try a different search term or category.</p>
        </div>
      )}
    </section>
  );
}
