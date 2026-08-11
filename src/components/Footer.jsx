import {
  FaMortarPestle,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { categories } from "../data/products";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Medicines", href: "#products" },
  { label: "Offers", href: "#offers" },
  { label: "About Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaTwitter, label: "Twitter" },
  { icon: FaLinkedinIn, label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-mint-100">
      <div className="container-px py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <a href="#home" className="flex items-center gap-2 mb-4">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-pine-500 text-white">
              <FaMortarPestle className="text-base" />
            </span>
            <span className="font-display font-bold text-lg text-white">
              Wellspring<span className="text-pine-300">Rx</span>
            </span>
          </a>
          <p className="text-sm text-mint-100/70 leading-relaxed">
            Your trusted neighborhood pharmacy, online. Genuine medicines and
            wellness essentials, delivered with care.
          </p>
          <div className="flex gap-3 mt-5">
            {SOCIALS.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-pine-500 transition-colors"
              >
                <Icon className="text-sm" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display font-semibold text-white mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm text-mint-100/70">
            {QUICK_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-display font-semibold text-white mb-4">
            Categories
          </h4>
          <ul className="space-y-2.5 text-sm text-mint-100/70">
            {categories.map((c) => (
              <li key={c.id}>
                <a href="#categories" className="hover:text-white transition-colors">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display font-semibold text-white mb-4">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-mint-100/70">
            <li className="flex items-start gap-2">
              <FaMapMarkerAlt className="mt-0.5 shrink-0" />
              123 Wellness Street, Hyderabad, India
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="shrink-0" /> +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="shrink-0" /> care@wellspringrx.example
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="container-px py-5 text-xs text-mint-100/60 text-center">
          © {new Date().getFullYear()} WellspringRx. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
