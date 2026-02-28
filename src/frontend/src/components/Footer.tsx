const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", emoji: "📘" },
  { label: "Instagram", href: "#", emoji: "📸" },
  { label: "Twitter / X", href: "#", emoji: "🐦" },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const CAFFEINE_HOSTNAME =
  typeof window !== "undefined" ? window.location.hostname : "";

export default function Footer() {
  return (
    <footer
      style={{
        background:
          "linear-gradient(160deg, var(--cafe-secondary) 0%, var(--cafe-dark) 100%)",
        color: "var(--cafe-cream)",
      }}
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <h3
            className="font-playfair text-2xl font-bold mb-3"
            style={{ color: "var(--cafe-gold)" }}
          >
            8CueCafe
          </h3>
          <p
            className="text-sm leading-relaxed mb-5 opacity-80"
            style={{ maxWidth: "260px" }}
          >
            Your daily dose of happiness. Premium coffee crafted with love in
            the heart of Gorakhpur, UP.
          </p>
          {/* Social links */}
          <div className="flex gap-3">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="h-9 w-9 rounded-full flex items-center justify-center text-base transition-all duration-200 hover:scale-110"
                style={{
                  backgroundColor: "rgba(192, 160, 128, 0.2)",
                  border: "1px solid rgba(192, 160, 128, 0.3)",
                }}
              >
                {s.emoji}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4
            className="font-poppins font-semibold text-sm uppercase tracking-widest mb-4"
            style={{ color: "var(--cafe-gold)" }}
          >
            Quick Links
          </h4>
          <ul className="space-y-2.5 list-none p-0 m-0">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity hover:text-cafe-gold"
                  style={{ color: "var(--cafe-cream)" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Branches */}
        <div>
          <h4
            className="font-poppins font-semibold text-sm uppercase tracking-widest mb-4"
            style={{ color: "var(--cafe-gold)" }}
          >
            Our Branches
          </h4>
          <ul className="space-y-2.5 list-none p-0 m-0">
            {["Gorakhpur (Main)", "Prayagraj", "Lucknow", "Varanasi"].map(
              (branch) => (
                <li key={branch}>
                  <span
                    className="text-sm opacity-70"
                    style={{ color: "var(--cafe-cream)" }}
                  >
                    📍 {branch}
                  </span>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(215, 204, 200, 0.15)" }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs opacity-60">
          <p style={{ color: "var(--cafe-cream)" }}>
            © {CURRENT_YEAR} 8CueCafe. All Rights Reserved.
          </p>
          <p style={{ color: "var(--cafe-cream)" }}>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(CAFFEINE_HOSTNAME)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-100 transition-opacity underline-offset-2 hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
