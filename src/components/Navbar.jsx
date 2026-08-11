import { useState } from "react";
import {
  FaMortarPestle,
  FaSearch,
  FaShoppingCart,
  FaUserCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Medicines", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "Offers", href: "#offers" },
  { label: "About Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onSearchSubmit }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { totalItems, setIsCartOpen } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    onSearchSubmit?.(query);
    setSearchOpen(false);
    setMenuOpen(false);
    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-pine-100">
      <nav className="container-px flex items-center justify-between h-16 lg:h-20">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-pine-500 text-white">
            <FaMortarPestle className="text-base" />
          </span>
          <span className="font-display font-bold text-lg text-ink-900">
            Wellspring<span className="text-pine-500">Rx</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8 font-medium text-ink-700">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative py-2 hover:text-pine-600 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-pine-500 hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            aria-label="Search"
            onClick={() => setSearchOpen((s) => !s)}
            className="p-2.5 rounded-full hover:bg-pine-50 text-ink-700 hover:text-pine-600 transition-colors"
          >
            <FaSearch />
          </button>
          <button
            aria-label="Open cart"
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 rounded-full hover:bg-pine-50 text-ink-700 hover:text-pine-600 transition-colors"
          >
            <FaShoppingCart />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-coral-500 text-white text-[10px] font-mono font-bold w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
          <button className="hidden sm:inline-flex items-center gap-2 rounded-full border border-pine-200 px-4 py-2 text-sm font-semibold text-pine-600 hover:bg-pine-50 transition-colors">
            <FaUserCircle /> Login
          </button>
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((m) => !m)}
            className="lg:hidden p-2.5 rounded-full hover:bg-pine-50 text-ink-900"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Search bar */}
      {searchOpen && (
        <div className="border-t border-pine-100 bg-white">
          <form
            onSubmit={handleSearch}
            className="container-px py-3 flex items-center gap-2"
          >
            <FaSearch className="text-ink-300" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicines, vitamins, devices..."
              className="flex-1 outline-none text-sm py-1 bg-transparent"
            />
            <button type="submit" className="btn-primary !px-4 !py-2 text-sm">
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-pine-100 bg-white">
          <ul className="container-px py-3 flex flex-col gap-1 font-medium text-ink-700">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2.5 px-2 rounded-lg hover:bg-pine-50 hover:text-pine-600 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full border border-pine-200 px-4 py-2.5 text-sm font-semibold text-pine-600 hover:bg-pine-50 transition-colors">
                <FaUserCircle /> Login / Account
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
