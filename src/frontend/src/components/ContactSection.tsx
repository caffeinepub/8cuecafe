import { useState } from "react";
import { useActor } from "../hooks/useActor";

interface ContactSectionProps {
  onToast: (type: "success" | "error" | "info", message: string) => void;
}

export default function ContactSection({ onToast }: ContactSectionProps) {
  const { actor } = useActor();

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      onToast("error", "Unable to connect. Please try again.");
      return;
    }
    setIsSubmittingContact(true);
    try {
      const success = await actor.submitContact({
        name: contactForm.name,
        email: contactForm.email,
        message: contactForm.message,
      });
      if (success) {
        onToast("success", "Message sent! We'll get back to you soon.");
        setContactForm({ name: "", email: "", message: "" });
      } else {
        onToast("error", "Failed to send message. Please try again.");
      }
    } catch {
      onToast("error", "Failed to send message. Please try again.");
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes("@")) {
      onToast("error", "Please enter a valid email address.");
      return;
    }
    if (!actor) {
      onToast("error", "Unable to connect. Please try again.");
      return;
    }
    setIsSubscribing(true);
    try {
      const success = await actor.subscribeNewsletter(newsletterEmail);
      if (success) {
        onToast("success", "Subscribed! Welcome to the 8CueCafe family ☕");
        setNewsletterEmail("");
      } else {
        onToast("info", "You're already subscribed!");
      }
    } catch {
      onToast("error", "Subscription failed. Please try again.");
    } finally {
      setIsSubscribing(false);
    }
  };

  const inputCls =
    "w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all duration-200 focus:ring-2 font-poppins";
  const inputStyle = {
    backgroundColor: "white",
    borderColor: "var(--cafe-accent)",
    color: "var(--cafe-text)",
  };

  return (
    <section
      id="contact"
      className="py-20 px-4"
      style={{ backgroundColor: "var(--cafe-cream)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
            style={{ color: "var(--cafe-primary)" }}
          >
            ── Get In Touch ──
          </p>
          <h2 className="section-title">Contact Us</h2>
          <div className="section-divider" />
          <p className="section-subtitle mt-4">
            We'd love to hear from you. Say hello! 👋
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className="card-cafe p-8">
            <h3
              className="font-playfair text-xl font-bold mb-6"
              style={{ color: "var(--cafe-secondary)" }}
            >
              Send Us a Message
            </h3>
            <form
              onSubmit={handleContactSubmit}
              className="space-y-4"
              noValidate
            >
              <div>
                <label
                  className="block text-xs font-semibold mb-1.5 uppercase tracking-wide"
                  style={{ color: "var(--cafe-muted)" }}
                  htmlFor="contact-name"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Rahul Sharma"
                  className={inputCls}
                  style={inputStyle}
                  required
                  autoComplete="name"
                />
              </div>

              <div>
                <label
                  className="block text-xs font-semibold mb-1.5 uppercase tracking-wide"
                  style={{ color: "var(--cafe-muted)" }}
                  htmlFor="contact-email"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder="rahul@example.com"
                  className={inputCls}
                  style={inputStyle}
                  required
                  autoComplete="email"
                />
              </div>

              <div>
                <label
                  className="block text-xs font-semibold mb-1.5 uppercase tracking-wide"
                  style={{ color: "var(--cafe-muted)" }}
                  htmlFor="contact-message"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="Tell us about your experience or inquiry..."
                  rows={5}
                  className={`${inputCls} resize-none`}
                  style={inputStyle}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingContact}
                className="w-full btn-primary justify-center py-3.5"
              >
                {isSubmittingContact ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Message ✉️"
                )}
              </button>
            </form>
          </div>

          {/* Contact Info + Newsletter */}
          <div className="flex flex-col gap-6">
            {/* Info card */}
            <div className="card-cafe p-8">
              <h3
                className="font-playfair text-xl font-bold mb-6"
                style={{ color: "var(--cafe-secondary)" }}
              >
                Find Us
              </h3>

              <div className="space-y-5">
                {[
                  {
                    emoji: "📍",
                    label: "Address",
                    value: "Gorakhpur, Uttar Pradesh, India",
                  },
                  {
                    emoji: "📞",
                    label: "Phone",
                    value: "+91 98765 43210",
                    href: "tel:+919876543210",
                  },
                  {
                    emoji: "✉️",
                    label: "Email",
                    value: "hello@8cuecafe.com",
                    href: "mailto:hello@8cuecafe.com",
                  },
                  {
                    emoji: "⏰",
                    label: "Hours",
                    value: "Mon–Sat: 8am – 10pm\nSun: 9am – 9pm",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="text-xl mt-0.5 shrink-0">
                      {item.emoji}
                    </span>
                    <div>
                      <p
                        className="text-xs font-semibold uppercase tracking-wide mb-0.5"
                        style={{ color: "var(--cafe-muted)" }}
                      >
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-medium hover:underline transition-colors"
                          style={{ color: "var(--cafe-secondary)" }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p
                          className="text-sm font-medium whitespace-pre-line"
                          style={{ color: "var(--cafe-secondary)" }}
                        >
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div
              className="card-cafe p-6"
              style={{
                background:
                  "linear-gradient(135deg, var(--cafe-primary) 0%, var(--cafe-secondary) 100%)",
                border: "none",
              }}
            >
              <h3
                className="font-playfair text-xl font-bold mb-2"
                style={{ color: "var(--cafe-cream)" }}
              >
                📬 Newsletter
              </h3>
              <p
                className="text-sm mb-5 opacity-80"
                style={{ color: "var(--cafe-cream)" }}
              >
                Get exclusive offers, seasonal menus & café updates!
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 rounded-xl text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: "rgba(255,248,240,0.15)",
                    color: "var(--cafe-cream)",
                    border: "1px solid rgba(255,248,240,0.3)",
                  }}
                  required
                  autoComplete="email"
                />
                <button
                  type="submit"
                  disabled={isSubscribing}
                  className="px-4 py-3 rounded-xl font-semibold text-sm transition-all shrink-0"
                  style={{
                    backgroundColor: "var(--cafe-gold)",
                    color: "var(--cafe-secondary)",
                  }}
                >
                  {isSubscribing ? "..." : "Subscribe"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
