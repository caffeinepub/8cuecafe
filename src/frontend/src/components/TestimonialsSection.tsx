const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    location: "Gorakhpur",
    review:
      "Best coffee in Gorakhpur! The ambience is amazing and the staff is super friendly. My go-to place every weekend. The Cappuccino Royale is absolutely divine!",
    rating: 5,
    avatar: "RS",
    color: "#6F4E37",
  },
  {
    name: "Priya Singh",
    location: "Lucknow",
    review:
      "Visited the Lucknow branch and loved it. The cold brew is absolutely divine. The cheesecake paired with it was a match made in heaven. Will definitely come back!",
    rating: 5,
    avatar: "PS",
    color: "#8B6B5A",
  },
  {
    name: "Amit Verma",
    location: "Varanasi",
    review:
      "8CueCafe has the perfect blend of great coffee and cozy vibes. The cheesecake is to die for! I've tried every branch and they all maintain the same high standards.",
    rating: 5,
    avatar: "AV",
    color: "#3E2723",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {["s1", "s2", "s3", "s4", "s5"].map((key, i) => (
        <span
          key={key}
          className="text-lg"
          style={{
            color: i < rating ? "var(--cafe-gold)" : "var(--cafe-accent)",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      className="py-20 px-4"
      style={{ backgroundColor: "var(--cafe-accent)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
            style={{ color: "var(--cafe-primary)" }}
          >
            ── Testimonials ──
          </p>
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="section-divider" />
          <p className="section-subtitle mt-4">
            Real stories from our beloved café family
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.name} className="card-cafe p-6 relative">
              {/* Quote mark */}
              <span
                className="absolute top-4 right-5 font-playfair font-bold text-6xl leading-none opacity-10 pointer-events-none"
                style={{ color: "var(--cafe-primary)" }}
                aria-hidden="true"
              >
                "
              </span>

              {/* Stars */}
              <StarRating rating={testimonial.rating} />

              {/* Review text */}
              <p
                className="mt-3 mb-5 text-sm leading-relaxed"
                style={{ color: "var(--cafe-text)" }}
              >
                "{testimonial.review}"
              </p>

              {/* Reviewer */}
              <div
                className="flex items-center gap-3 pt-3 border-t"
                style={{ borderColor: "var(--cafe-accent)" }}
              >
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0"
                  style={{ backgroundColor: testimonial.color }}
                  aria-hidden="true"
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <p
                    className="font-playfair font-bold text-sm"
                    style={{ color: "var(--cafe-secondary)" }}
                  >
                    {testimonial.name}
                  </p>
                  <p className="text-xs" style={{ color: "var(--cafe-muted)" }}>
                    📍 {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
