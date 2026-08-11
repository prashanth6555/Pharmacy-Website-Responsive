import { FaArrowRight, FaClock } from "react-icons/fa";

export default function Offers() {
  return (
    <section id="offers" className="container-px">
      <div className="relative overflow-hidden rounded-xl2 bg-pine-500 text-white px-6 sm:px-12 py-12 sm:py-16 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* decorative pulse line */}
        <svg
          className="absolute inset-0 w-full h-full opacity-10"
          viewBox="0 0 800 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polyline
            points="0,150 200,150 230,150 250,70 270,230 290,150 340,150 600,150 620,150 640,90 660,210 680,150 800,150"
            fill="none"
            stroke="white"
            strokeWidth="3"
          />
        </svg>

        <div className="relative z-10 text-center lg:text-left max-w-xl">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-[0.18em] uppercase text-mint-100 mb-4">
            <FaClock /> Limited Time
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
            Get Up to 30% Off on Health Essentials
          </h2>
          <p className="mt-3 text-mint-100/90 text-sm sm:text-base">
            Stock up on daily vitamins, personal care, and wellness devices
            before the offer ends. Discount applied automatically at checkout.
          </p>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="font-mono text-6xl sm:text-7xl font-extrabold">
            30<span className="text-3xl align-top">%</span>
          </div>
          <a
            href="#products"
            className="btn-coral !bg-white !text-pine-600 hover:!bg-mint-100"
          >
            Grab the Offer <FaArrowRight className="text-sm" />
          </a>
        </div>
      </div>
    </section>
  );
}
