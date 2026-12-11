"use client";

import { useEffect, useState } from "react";
import { isSfxMuted, toggleSfxMute } from "@/lib/sound";

export function HeaderActions() {
  const [muted, setMuted] = useState(false);
  const [rootVerified, setRootVerified] = useState(false);

  useEffect(() => {
    setMuted(isSfxMuted());
    setRootVerified(localStorage.getItem("minoway-root-verified") === "1");

    const onSfxChange = (e: Event) => {
      setMuted(Boolean((e as CustomEvent<boolean>).detail));
    };
    const onRootChange = () => {
      setRootVerified(localStorage.getItem("minoway-root-verified") === "1");
    };

    window.addEventListener("minoway-sfx-change", onSfxChange);
    window.addEventListener("minoway-root-change", onRootChange);
    return () => {
      window.removeEventListener("minoway-sfx-change", onSfxChange);
      window.removeEventListener("minoway-root-change", onRootChange);
    };
  }, []);

  const openPalette = () => {
    window.dispatchEvent(new Event("minoway-open-palette"));
  };

  return (
    <div className="header-utils">
      {rootVerified ? (
        <span className="root-badge" title="CTF Crypto Mission Solved">
          ROOT_VERIFIED
        </span>
      ) : null}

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