"use client";

import { useEffect, useRef, useState } from "react";

export function MotionReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`ae-reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const MARQUEE_ITEMS = [
  "OFFENSIVE SECURITY",
  "CRYPTOGRAPHY & LATTICES",
  "WEB / APPSEC",
  "REVERSE ENGINEERING",
  "PYTHON & RUST TOOLING",
  "AI SECURITY WORKFLOWS",
  "25:00 // NIGHTCORD",
  "HENSHIN // RIDER CORE",
];

export function KineticMarquee() {
  const loopItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="ae-marquee" aria-hidden="true">
      <div className="ae-marquee-track">
        {loopItems.map((item, idx) => (
          <span className="ae-marquee-item" key={`${item}-${idx}`}>
            <span className="ae-marquee-dot">+</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}