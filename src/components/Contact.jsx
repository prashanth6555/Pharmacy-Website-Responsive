import { useState } from "react";
import { FaPaperPlane, FaCheckCircle } from "react-icons/fa";

const initialForm = { name: "", email: "", phone: "", message: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[0-9+\-\s]{7,15}$/.test(form.phone)) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!form.message.trim()) {
    errors.message = "Please enter a message.";
  } else if (form.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const fieldClass = (field) =>
    `w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors bg-white ${
      errors[field]
        ? "border-coral-500 focus:border-coral-500"
        : "border-pine-100 focus:border-pine-400"
    }`;

  return (
    <section id="contact" className="section-py container-px">
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <span className="eyebrow mb-3">Get in Touch</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink-900">
            Contact Us
          </h2>
          <p className="mt-3 text-ink-500 max-w-md">
            Questions about an order, a prescription, or a product? Send us a
            message and our pharmacist team will get back within a few hours.
          </p>

          <div className="mt-8 space-y-3 text-sm text-ink-700">
            <p><span className="font-semibold text-ink-900">Phone:</span> +91 98765 43210</p>
            <p><span className="font-semibold text-ink-900">Email:</span> care@wellspringrx.example</p>
            <p><span className="font-semibold text-ink-900">Hours:</span> Mon–Sun, 24/7</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {submitted && (
            <div className="flex items-center gap-2 bg-pine-50 text-pine-700 rounded-xl px-4 py-3 text-sm font-medium">
              <FaCheckCircle /> Message sent! We'll be in touch shortly.
            </div>
          )}

          <div>
            <label htmlFor="name" className="text-xs font-semibold text-ink-700 mb-1 block">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              className={fieldClass("name")}
            />
            {errors.name && (
              <p className="text-xs text-coral-600 mt-1">{errors.name}</p>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="text-xs font-semibold text-ink-700 mb-1 block">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={fieldClass("email")}
              />
              {errors.email && (
                <p className="text-xs text-coral-600 mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="phone" className="text-xs font-semibold text-ink-700 mb-1 block">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 00000 00000"
                className={fieldClass("phone")}
              />
              {errors.phone && (
                <p className="text-xs text-coral-600 mt-1">{errors.phone}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="message" className="text-xs font-semibold text-ink-700 mb-1 block">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="How can we help?"
              className={fieldClass("message")}
            />
            {errors.message && (
              <p className="text-xs text-coral-600 mt-1">{errors.message}</p>
            )}
          </div>

          <button type="submit" className="btn-primary w-full sm:w-auto">
            Send Message <FaPaperPlane className="text-sm" />
          </button>
        </form>
      </div>
    </section>
  );
}
