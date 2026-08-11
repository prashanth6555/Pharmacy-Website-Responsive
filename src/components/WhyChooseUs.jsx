import { FaCertificate, FaTruck, FaLock, FaHeadset } from "react-icons/fa";

const FEATURES = [
  {
    icon: FaCertificate,
    title: "Genuine Products",
    desc: "Sourced directly from licensed manufacturers and verified by pharmacists.",
  },
  {
    icon: FaTruck,
    title: "Fast Delivery",
    desc: "Same-day and express delivery slots available across the city.",
  },
  {
    icon: FaLock,
    title: "Secure Payments",
    desc: "Encrypted checkout with multiple trusted payment options.",
  },
  {
    icon: FaHeadset,
    title: "24/7 Support",
    desc: "Talk to a real pharmacist any time, day or night.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-py container-px bg-mint-50">
      <div className="max-w-xl mb-10">
        <span className="eyebrow mb-3">Why WellspringRx</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-ink-900">
          Why Choose Us
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl bg-white border border-pine-100 p-6 hover:shadow-cardHover hover:-translate-y-1 transition-all duration-200"
          >
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-pine-50 text-pine-600 mb-4">
              <Icon className="text-xl" />
            </span>
            <h3 className="font-display font-semibold text-ink-900 mb-2">
              {title}
            </h3>
            <p className="text-sm text-ink-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
