import { FaArrowRight, FaTags, FaShieldAlt, FaClock } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-mint-100">
      <div className="container-px section-py grid lg:grid-cols-2 gap-12 items-center">
        {/* Text column */}
        <div className="animate-fadeUp">
          <span className="eyebrow mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-coral-500" />
            Licensed Online Pharmacy
          </span>
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.08] text-ink-900">
            Your Health,
            <br />
            <span className="text-pine-500">Our Priority.</span>
          </h1>
          <p className="mt-5 text-ink-500 text-base sm:text-lg max-w-md">
            Genuine medicines, wellness essentials, and expert care —
            delivered to your door in as fast as 60 minutes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#products" className="btn-primary">
              Shop Medicines <FaArrowRight className="text-sm" />
            </a>
            <a href="#offers" className="btn-secondary">
              Explore Offers
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            <div className="flex items-center gap-2 text-sm text-ink-700">
              <FaShieldAlt className="text-pine-500" /> 100% Genuine
            </div>
            <div className="flex items-center gap-2 text-sm text-ink-700">
              <FaClock className="text-pine-500" /> 60-Min Delivery
            </div>
            <div className="flex items-center gap-2 text-sm text-ink-700">
              <FaTags className="text-pine-500" /> Up to 30% Off
            </div>
          </div>
        </div>

        {/* Visual column */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md aspect-square rounded-xl2 bg-white shadow-pop flex items-center justify-center animate-floatSlow">
            <svg
              viewBox="0 0 300 300"
              className="w-3/4 h-3/4"
              aria-hidden="true"
            >
              <circle cx="150" cy="150" r="130" fill="#EAF4F1" />
              <rect
                x="120"
                y="70"
                width="60"
                height="160"
                rx="16"
                fill="#0F6B5C"
              />
              <rect
                x="70"
                y="120"
                width="160"
                height="60"
                rx="16"
                fill="#0F6B5C"
              />
              <rect
                x="140"
                y="90"
                width="20"
                height="120"
                rx="8"
                fill="#EAF4F1"
              />
              <rect
                x="90"
                y="140"
                width="120"
                height="20"
                rx="8"
                fill="#EAF4F1"
              />
            </svg>
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-card px-4 py-3 flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-coral-500/10 text-coral-500 flex items-center justify-center font-bold text-xs font-mono">
                Rx
              </span>
              <div className="text-xs">
                <p className="font-semibold text-ink-900">Pharmacist Verified</p>
                <p className="text-ink-500">Every single order</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
