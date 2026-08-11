import { useState } from "react";
import { FaStar, FaRegHeart, FaHeart, FaShoppingCart, FaCapsules } from "react-icons/fa";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [wishlisted, setWishlisted] = useState(false);
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="group relative flex flex-col rounded-2xl border border-pine-100 bg-white overflow-hidden hover:shadow-cardHover hover:border-pine-200 transition-all duration-200">
      {/* Image placeholder */}
      <div className="relative aspect-[4/3] bg-mint-100 flex items-center justify-center">
        <FaCapsules className="text-5xl text-pine-300" />
        {product.tag && (
          <span className="absolute top-3 left-3 text-[10px] font-mono font-semibold uppercase tracking-wide bg-pine-500 text-white px-2 py-1 rounded-full">
            {product.tag}
          </span>
        )}
        <button
          aria-label="Toggle wishlist"
          onClick={() => setWishlisted((w) => !w)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-coral-500 hover:scale-110 transition-transform"
        >
          {wishlisted ? <FaHeart /> : <FaRegHeart />}
        </button>
        {discount > 0 && (
          <span className="absolute bottom-3 right-3 text-[11px] font-mono font-bold bg-coral-500 text-white px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <p className="text-[11px] uppercase tracking-wide text-pine-500 font-semibold font-mono">
          {product.category}
        </p>
        <h3 className="mt-1 font-display font-semibold text-ink-900 text-sm sm:text-base leading-snug line-clamp-2">
          {product.name}
        </h3>

        <div className="mt-2 flex items-center gap-1 text-xs text-ink-500">
          <FaStar className="text-gold" />
          <span className="font-semibold text-ink-700">{product.rating}</span>
          <span>({product.reviews})</span>
        </div>

        <div className="mt-3 flex items-baseline gap-2 font-mono">
          <span className="text-lg font-bold text-ink-900">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-ink-300 line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        <button
          onClick={() => addToCart(product)}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-pine-500 text-white text-sm font-semibold py-2.5 hover:bg-pine-600 active:scale-[0.98] transition-all"
        >
          <FaShoppingCart className="text-xs" /> Add to Cart
        </button>
      </div>
    </div>
  );
}
