"use client";

import { useEffect, useState } from "react";

export type ThemeMode = "sekai" | "henshin";

export function ModeController() {
  const [mode, setMode] = useState<ThemeMode>("sekai");
  const [wiping, setWiping] = useState<ThemeMode | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("minoway-mode") as ThemeMode | null;
    const initial: ThemeMode = saved === "henshin" ? "henshin" : "sekai";
    setMode(initial);
    document.documentElement.setAttribute("data-mode", initial);
  }, []);

  const triggerSwitch = (nextMode: ThemeMode) => {
    if (wiping) return;
    setWiping(nextMode);

    setTimeout(() => {
      setMode(nextMode);
      document.documentElement.setAttribute("data-mode", nextMode);
      localStorage.setItem("minoway-mode", nextMode);
      window.dispatchEvent(new CustomEvent("minoway-mode-change", { detail: nextMode }));
    }, 260);

    setTimeout(() => {
      setWiping(null);
    }, 640);
  };

  const toggleMode = () => {
    triggerSwitch(mode === "sekai" ? "henshin" : "sekai");
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.toLowerCase() === "h" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleMode();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <>
      <button
        type="button"
        onClick={toggleMode}
        className="mode-toggle"
        title="Switch Theme Mode (Shortcut: H)"
        aria-label="Switch theme mode"
      >
        <span className="mode-dot" />
        <span className="mode-label">
          {mode === "sekai" ? "25:00 // SEKAI" : "HENSHIN // CORE"}
        </span>
        <kbd className="mode-kbd">H</kbd>
      </button>

      {wiping ? (
        <div className={`shutter-overlay shutter-${wiping}`} aria-hidden="true">
          <div className="shutter-panel top" />
          <div className="shutter-panel bottom" />
          <div className="shutter-speedlines" />
          <div className="shutter-banner">
            <span className="shutter-sub">
              {wiping === "henshin" ? "RIDER SYSTEM // ENGAGED" : "NIGHTCORD AT 25:00 // SYNC"}
            </span>
            <strong className="shutter-glitch">
              {wiping === "henshin" ? "HENSHIN // OVERDRIVE" : "25:00 // EMPTY SEKAI"}
            </strong>
            <div className="shutter-progress">
              <div className="shutter-progress-fill" />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}