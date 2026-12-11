"use client";

import { useEffect, useState } from "react";

export function BootLoader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [splitting, setSplitting] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("minoway-booted")) return;

    setVisible(true);
    const start = performance.now();
    const duration = 820;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Exponential ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("minoway-booted", "1");
        setTimeout(() => setSplitting(true), 120);
        setTimeout(() => setVisible(false), 620);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (!visible) return null;

  return (
    <div className={`boot-overlay ${splitting ? "is-splitting" : ""}`} aria-hidden="true">
      <div className="boot-half top" />
      <div className="boot-half bottom" />

      <div className="boot-center">
        <span className="boot-tag">MINOWAY // KERNEL_INIT</span>
        <div className="boot-counter">{String(progress).padStart(3, "0")}%</div>
        <div className="boot-bar">
          <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="boot-status">
          {progress < 40
            ? "MOUNTING CRYPTO MODULES..."
            : progress < 85
            ? "SYNCING SEKAI // RIDER TELEMETRY..."
            : "ACCESS GRANTED"}
        </span>
      </div>
    </div>
  );
}