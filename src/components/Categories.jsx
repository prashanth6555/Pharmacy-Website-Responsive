import {
  FaPills,
  FaLeaf,
  FaPumpSoap,
  FaBaby,
  FaStethoscope,
  FaHandSparkles,
} from "react-icons/fa";
import { categories } from "../data/products";

const ICONS = {
  FaPills: FaPills,
  FaLeaf: FaLeaf,
  FaPumpSoap: FaPumpSoap,
  FaBaby: FaBaby,
  FaStethoscope: FaStethoscope,
  FaHandSparkles: FaHandSparkles,
};

export default function Categories({ onSelectCategory }) {
  return (
    <section id="categories" className="section-py container-px">
      <div className="max-w-xl mb-10">
        <span className="eyebrow mb-3">Browse</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-ink-900">
          Shop by Category
        </h2>
        <p className="mt-3 text-ink-500">
          Everything your household needs, organized so you find it fast.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {categories.map((cat) => {
          const Icon = ICONS[cat.icon];
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory?.(cat.name)}
              className="group text-left rounded-2xl border border-pine-100 bg-white p-5 sm:p-6 hover:border-pine-300 hover:shadow-cardHover transition-all duration-200"
            >
              <span
                className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${cat.color} mb-4 group-hover:scale-110 transition-transform`}
              >
                <Icon className="text-lg" />
              </span>
              <h3 className="font-display font-semibold text-ink-900 text-sm sm:text-base">
                {cat.name}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-ink-500">{cat.desc}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
