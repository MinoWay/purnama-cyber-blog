"use client";

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function MotionReveal({
  children,
  delay = 0,
  className = "",
}: MotionRevealProps) {
  return (
    <div
      className={`ae-reveal-block ${className}`.trim()}
      style={{
        animationDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const DEFAULT_MARQUEE_ITEMS = [
  "CRYPTOGRAPHY & LATTICES",
  "WEB / APPSEC",
  "REVERSE ENGINEERING",
  "PYTHON & RUST TOOLING",
  "AI SECURITY WORKFLOWS",
  "25:00 // SEKAI CORE",
  "HENSHIN // OVERDRIVE",
];

export function KineticMarquee({ items }: { items?: string[] }) {
  const list = items && items.length > 0 ? items : DEFAULT_MARQUEE_ITEMS;
  const repeated = [...list, ...list];

  return (
    <div className="kinetic-marquee" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span className="marquee-sep">+</span>
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}