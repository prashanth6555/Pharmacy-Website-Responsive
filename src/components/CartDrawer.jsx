import { FaTimes, FaPlus, FaMinus, FaTrashAlt, FaShoppingBag, FaCapsules } from "react-icons/fa";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setIsCartOpen(false)}
        className={`fixed inset-0 bg-ink-900/40 z-50 transition-opacity duration-300 ${
          isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-pop flex flex-col transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isCartOpen}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-pine-100">
          <h3 className="font-display font-semibold text-lg text-ink-900 flex items-center gap-2">
            <FaShoppingBag className="text-pine-500" /> Your Cart
            <span className="text-sm font-normal text-ink-500">
              ({totalItems} item{totalItems !== 1 ? "s" : ""})
            </span>
          </h3>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="p-2 rounded-full hover:bg-pine-50 text-ink-700"
          >
            <FaTimes />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto thin-scrollbar px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20 text-ink-500">
              <FaShoppingBag className="text-4xl mb-3 text-pine-200" />
              <p className="font-medium">Your cart is empty</p>
              <p className="text-sm">Add some products to get started.</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-3 border-b border-pine-50 pb-4">
                <div className="w-16 h-16 rounded-xl bg-mint-100 flex items-center justify-center shrink-0">
                  <FaCapsules className="text-pine-300 text-xl" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink-900 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-ink-500">{item.category}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 border border-pine-100 rounded-full px-2 py-1">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        aria-label="Decrease quantity"
                        className="w-5 h-5 flex items-center justify-center text-ink-700 hover:text-pine-600"
                      >
                        <FaMinus className="text-[10px]" />
                      </button>
                      <span className="text-xs font-mono font-semibold w-4 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => increaseQty(item.id)}
                        aria-label="Increase quantity"
                        className="w-5 h-5 flex items-center justify-center text-ink-700 hover:text-pine-600"
                      >
                        <FaPlus className="text-[10px]" />
                      </button>
                    </div>
                    <span className="font-mono text-sm font-bold text-ink-900">
                      ₹{item.price * item.qty}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                  className="text-ink-300 hover:text-coral-500 transition-colors self-start"
                >
                  <FaTrashAlt className="text-sm" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-pine-100 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm text-ink-700">
              <span>Subtotal</span>
              <span className="font-mono font-semibold text-ink-900">
                ₹{totalPrice}
              </span>
            </div>
            <button className="btn-primary w-full">Checkout</button>
          </div>
        )}
      </aside>
    </>
  );
}
