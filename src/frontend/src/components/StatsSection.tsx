import { useEffect, useRef, useState } from "react";

interface Stat {
  target: number;
  label: string;
  suffix: string;
  emoji: string;
}

const STATS: Stat[] = [
  { target: 5000, label: "Happy Customers", suffix: "+", emoji: "😊" },
  { target: 15000, label: "Cups Served", suffix: "+", emoji: "☕" },
  { target: 500, label: "5-Star Reviews", suffix: "+", emoji: "⭐" },
];

function useCountUp(target: number, isVisible: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  const frameRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isVisible || startedRef.current) return;
    startedRef.current = true;

    const startTime = performance.now();
    const easeOut = (t: number) => 1 - (1 - t) ** 3;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOut(progress);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [isVisible, target, duration]);

  return count;
}

function StatItem({ stat, isVisible }: { stat: Stat; isVisible: boolean }) {
  const count = useCountUp(stat.target, isVisible);

  return (
    <div className="flex flex-col items-center text-center px-6 py-8">
      <span className="text-4xl mb-3">{stat.emoji}</span>
      <div className="flex items-end gap-0.5 mb-2">
        <span
          className="font-playfair font-bold leading-none"
          style={{
            color: "var(--cafe-gold)",
            fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
          }}
        >
          {count.toLocaleString("en-IN")}
        </span>
        <span
          className="font-bold text-2xl mb-1"
          style={{ color: "var(--cafe-gold)" }}
        >
          {stat.suffix}
        </span>
      </div>
      <p
        className="font-poppins font-medium text-sm uppercase tracking-widest"
        style={{ color: "rgba(215, 204, 200, 0.8)" }}
      >
        {stat.label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    const current = sectionRef.current;
    if (current) observer.observe(current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-16 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, var(--cafe-secondary) 0%, var(--cafe-dark) 50%, var(--cafe-secondary) 100%)",
      }}
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, var(--cafe-gold) 1px, transparent 1px),
                           radial-gradient(circle at 75% 75%, var(--cafe-gold) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4">
        {/* Section label */}
        <div className="text-center mb-10">
          <p
            className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
            style={{ color: "var(--cafe-gold)" }}
          >
            ── By The Numbers ──
          </p>
          <h2
            className="font-playfair text-3xl md:text-4xl font-bold"
            style={{ color: "var(--cafe-cream)" }}
          >
            Gorakhpur's Most Loved Café
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
