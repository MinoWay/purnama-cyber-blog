"use client";

import { useEffect, useRef, useState } from "react";
import type { ThemeMode } from "./ModeController";
import { getVoiceFrequencyData, toggleCharacterVoice } from "@/lib/sound";

type VisualFilter = "raw" | "tactical" | "blueprint";
const BAR_COUNT = 24;

export function HeroVisual() {
  const [mode, setMode] = useState<ThemeMode>("sekai");
  const [filter, setFilter] = useState<VisualFilter>("raw");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });
  const [punching, setPunching] = useState(false);
  const [playingVoice, setPlayingVoice] = useState(false);
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-mode") as ThemeMode | null;
    if (current === "henshin" || current === "sekai") {
      setMode(current);
    }

    const onModeChange = (e: Event) => {
      const detail = (e as CustomEvent<ThemeMode>).detail;
      if (detail) {
        setMode(detail);
        setPunching(true);
        setTimeout(() => setPunching(false), 520);
      }
    };

    const onVoiceState = (e: Event) => {
      const detail = (e as CustomEvent<{ playing: boolean }>).detail;
      setPlayingVoice(Boolean(detail?.playing));
    };

    window.addEventListener("minoway-mode-change", onModeChange);
    window.addEventListener("minoway-voice-state", onVoiceState);
    return () => {
      window.removeEventListener("minoway-mode-change", onModeChange);
      window.removeEventListener("minoway-voice-state", onVoiceState);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const freqBuffer = new Uint8Array(32);

    const animateBars = () => {
      const hasData = getVoiceFrequencyData(freqBuffer);

      for (let i = 0; i < BAR_COUNT; i++) {
        const el = barsRef.current[i];
        if (!el) continue;

        if (hasData) {
          const bin = Math.min(freqBuffer.length - 1, Math.floor((i / BAR_COUNT) * 20));
          const ratio = freqBuffer[bin] / 255;
          const heightPct = Math.max(12, Math.round(ratio * 100));
          el.style.height = `${heightPct}%`;
          el.style.opacity = `${0.45 + ratio * 0.55}`;
        } else {
          el.style.height = "12%";
          el.style.opacity = "0.28";
        }
      }

      rafId = window.requestAnimationFrame(animateBars);
    };

    rafId = window.requestAnimationFrame(animateBars);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    setTilt({ x: -(ry - 0.5) * 12, y: (rx - 0.5) * 12 });
    setGlare({ x: rx * 100, y: ry * 100, active: true });
  };

  const resetTilt = () => {
    setTilt({ x: 0, y: 0 });
    setGlare((prev) => ({ ...prev, active: false }));
  };

  const switchFilter = (next: VisualFilter) => {
    setFilter(next);
    setPunching(true);
    setTimeout(() => setPunching(false), 420);
  };

  const handleVoiceToggle = () => {
    setPunching(true);
    setTimeout(() => setPunching(false), 420);
    toggleCharacterVoice(mode);
  };

  return (
    <div
      className="hero-hud-card ae-float"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <div className="window-bar">
        <div className="window-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="window-title">
          {mode === "sekai" ? "sekai://25-00.sys" : "driver://henshin-core.sys"}
        </span>
      </div>

      <div className="hero-hud-body">
        <div className="hud-header-row">
          <span className={`hud-clock ${mode === "henshin" ? "rider" : ""}`}>
            {mode === "sekai" ? "25:00" : "OVERDRIVE"}
          </span>
          <span className="hud-subtitle">
            {mode === "sekai" ? "EMPTY SEKAI" : "RIDER CORE"}
          </span>
        </div>

        <div
          className={`hud-art-frame filter-${filter}`}
          style={{
            transform: `perspective(750px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <span className="hud-bracket tl" />
          <span className="hud-bracket tr" />
          <span className="hud-bracket bl" />
          <span className="hud-bracket br" />

          <img
            src={mode === "sekai" ? "/images/sekai-hero.jpeg" : "/images/henshin-hero.jpeg"}
            alt={mode === "sekai" ? "25:00 Empty Sekai visual" : "Henshin Rider visual"}
            className={`hud-art-img ${punching ? "ae-art-punch" : ""}`}
          />

          <div className="hud-shader-tint" />
          <div className="hud-scanline" />
          <div
            className="hud-glare"
            style={{
              opacity: glare.active ? 0.65 : 0,
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.34), transparent 58%)`,
            }}
          />
          <div className="hud-art-vignette" />

          <div
            className={`hud-visualizer ${playingVoice ? "is-active" : ""}`}
            aria-hidden="true"
          >
            {Array.from({ length: BAR_COUNT }).map((_, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  barsRef.current[idx] = el;
                }}
                className="hud-viz-bar"
              />
            ))}
          </div>

          <div className="hud-shader-bar" role="group" aria-label="Visual shader mode">
            {(["raw", "tactical", "blueprint"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => switchFilter(item)}
                className={`shader-chip ${filter === item ? "active" : ""}`}
              >
                {item.toUpperCase()}
              </button>
            ))}
            <button
              type="button"
              onClick={handleVoiceToggle}
              className={`shader-chip ${playingVoice ? "active" : ""}`}
              title="Play or Stop Character Voice"
            >
              {playingVoice ? "STOP" : "VOICE"}
            </button>
          </div>
        </div>

        <div className="hud-status-row">
          <span className="hud-live-indicator">
            <i className="hud-pulse-dot" />
            {mode === "sekai" ? "QUIET_RECON" : "FULL_THROTTLE"}
          </span>
          <span>PRESS [H] TO SWITCH</span>
        </div>
      </div>
    </div>
  );
}