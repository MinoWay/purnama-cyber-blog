"use client";

import { useEffect, useRef } from "react";
import type { ThemeMode } from "./ModeController";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  alpha: number;
  phase: number;
}

export function ParticleAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let mode: ThemeMode =
      document.documentElement.getAttribute("data-mode") === "henshin"
        ? "henshin"
        : "sekai";

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = 0;

    const count = width < 768 ? 26 : 48;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 1.2 + Math.random() * 2.2,
      speedY: 0.35 + Math.random() * 0.9,
      speedX: (Math.random() - 0.5) * 0.4,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onModeChange = (e: Event) => {
      const detail = (e as CustomEvent<ThemeMode>).detail;
      if (detail === "sekai" || detail === "henshin") {
        mode = detail;
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("minoway-mode-change", onModeChange);

    let tick = 0;
    const render = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (mode === "sekai") {
          // 25:00 // SEKAI: Rintik cahaya biru tenang jatuh perlahan
          p.y += p.speedY * 0.75;
          p.x += Math.sin(tick + p.phase) * 0.28;

          if (p.y > height + 10) {
            p.y = -10;
            p.x = Math.random() * width;
          }

          ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha * 0.55})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // HENSHIN // CORE: Bara api crimson/oranye melesat ke atas
          p.y -= p.speedY * 2.1;
          p.x += p.speedX + Math.sin(tick * 2 + p.phase) * 0.55;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }

          ctx.fillStyle =
            p.size > 2.3
              ? `rgba(249, 115, 22, ${p.alpha * 0.72})`
              : `rgba(239, 68, 68, ${p.alpha * 0.75})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.95, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("minoway-mode-change", onModeChange);
    };
  }, []);

return (
    <canvas
      ref={canvasRef}
      className="hud-particles"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}