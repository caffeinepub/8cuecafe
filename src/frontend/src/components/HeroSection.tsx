export default function HeroSection() {
  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
      style={{ backgroundColor: "var(--cafe-dark)" }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/cafe-hero.dim_1600x900.jpg"
          alt="8CueCafe atmosphere"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Dark overlay with warm gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(26,15,10,0.78) 0%, rgba(62,39,35,0.62) 50%, rgba(26,15,10,0.70) 100%)",
          }}
        />
      </div>

      {/* Decorative coffee bean pattern */}
      <div
        className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, var(--cafe-gold) 1px, transparent 1px),
                           radial-gradient(circle at 80% 20%, var(--cafe-gold) 1px, transparent 1px),
                           radial-gradient(circle at 50% 50%, var(--cafe-gold) 0.5px, transparent 0.5px)`,
          backgroundSize: "60px 60px, 80px 80px, 40px 40px",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-hero">
        {/* Location badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
          style={{
            background: "rgba(192, 160, 128, 0.2)",
            border: "1px solid rgba(192, 160, 128, 0.4)",
            color: "var(--cafe-gold)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span>📍</span>
          <span>Gorakhpur, Uttar Pradesh, India</span>
        </div>

        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "var(--cafe-cream)",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
          }}
        >
          Experience the Taste of{" "}
          <span
            style={{
              color: "var(--cafe-gold)",
              fontStyle: "italic",
            }}
          >
            Gorakhpur
          </span>
        </h1>

        <p
          className="text-lg md:text-xl lg:text-2xl mb-10 font-light leading-relaxed"
          style={{ color: "rgba(255, 248, 240, 0.85)" }}
        >
          Premium Coffee. Cozy Ambience. Unforgettable Moments.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            type="button"
            onClick={scrollToMenu}
            className="btn-primary text-base px-8 py-4"
          >
            ☕ Order Now
          </button>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-base px-8 py-4"
          >
            <span className="text-xl">💬</span>
            Quick Order on WhatsApp
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <button
            type="button"
            onClick={scrollToMenu}
            className="opacity-50 hover:opacity-100 transition-opacity"
            style={{ color: "var(--cafe-gold)" }}
            aria-label="Scroll to menu"
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-10"
        style={{
          background: "linear-gradient(to top, var(--cafe-bg), transparent)",
        }}
      />
    </section>
  );
}
