const GALLERY_ITEMS = [
  {
    src: "/assets/generated/gallery-1.dim_600x400.jpg",
    alt: "Latte art – rosette pattern in steamed milk",
    label: "Latte Art",
  },
  {
    src: "/assets/generated/gallery-2.dim_600x400.jpg",
    alt: "Cold brew coffee with cream swirl over ice",
    label: "Cold Brew",
  },
  {
    src: "/assets/generated/gallery-3.dim_600x400.jpg",
    alt: "Cozy café interior with warm Edison lighting",
    label: "Our Ambience",
  },
  {
    src: "/assets/generated/gallery-4.dim_600x400.jpg",
    alt: "Assorted snacks and desserts spread",
    label: "Snacks & Desserts",
  },
];

export default function GallerySection() {
  return (
    <section
      className="py-20 px-4"
      style={{ backgroundColor: "var(--cafe-bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p
            className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
            style={{ color: "var(--cafe-primary)" }}
          >
            ── Gallery ──
          </p>
          <h2 className="section-title">Our Gallery</h2>
          <div className="section-divider" />
          <p className="section-subtitle mt-4">
            A peek into the 8CueCafe experience
          </p>
        </div>

        {/* 2×2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.label}
              className="gallery-item relative group cursor-pointer"
              style={{ aspectRatio: "3/2" }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex items-end justify-start p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(to top, rgba(26,15,10,0.75) 0%, transparent 60%)",
                }}
              >
                <span
                  className="font-playfair font-bold text-lg"
                  style={{ color: "var(--cafe-cream)" }}
                >
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
