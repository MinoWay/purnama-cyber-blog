"use client";

import { useEffect, useState } from "react";
import { isSfxMuted, toggleSfxMute } from "@/lib/sound";

export function HeaderActions() {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(isSfxMuted());
    const onSfxChange = (e: Event) => {
      setMuted(Boolean((e as CustomEvent<boolean>).detail));
    };
    window.addEventListener("minoway-sfx-change", onSfxChange);
    return () => window.removeEventListener("minoway-sfx-change", onSfxChange);
  }, []);

  const openPalette = () => {
    window.dispatchEvent(new Event("minoway-open-palette"));
  };

  return (
    <div className="header-utils">
      <button
        type="button"
        onClick={openPalette}
        className="util-pill"
        title="Open Command Palette (Ctrl + K)"
        aria-label="Open command palette"
      >
        <span>CMD</span>
        <kbd className="mode-kbd">Ctrl+K</kbd>
      </button>

      <button
        type="button"
        onClick={() => setMuted(toggleSfxMute())}
        className={`util-pill ${muted ? "is-muted" : ""}`}
        title={muted ? "Unmute Web Audio SFX" : "Mute Web Audio SFX"}
        aria-label="Toggle sound effects"
      >
        <span>{muted ? "SFX:OFF" : "SFX:ON"}</span>
      </button>
    </div>
  );
}