"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { writeups } from "@/lib/writeups";
import { site } from "@/lib/site";
import { playPaletteOpen, playTick, toggleSfxMute } from "@/lib/sound";

interface PaletteAction {
  id: string;
  group: "SYSTEM" | "NAVIGATION" | "WRITEUPS";
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const actions = useMemo<PaletteAction[]>(() => {
    const sys: PaletteAction[] = [
      {
        id: "mode-sekai",
        group: "SYSTEM",
        label: "Switch to 25:00 // SEKAI Mode",
        hint: "THEME",
        keywords: "sekai nightcord dark blue quiet theme mode",
        run: () =>
          window.dispatchEvent(new CustomEvent("minoway-set-mode", { detail: "sekai" })),
      },
      {
        id: "mode-henshin",
        group: "SYSTEM",
        label: "Switch to HENSHIN // CORE Mode",
        hint: "THEME",
        keywords: "henshin rider geats crimson overdrive theme mode",
        run: () =>
          window.dispatchEvent(new CustomEvent("minoway-set-mode", { detail: "henshin" })),
      },
      {
        id: "open-terminal",
        group: "SYSTEM",
        label: "Launch Interactive CLI Terminal",
        hint: "KEY: `",
        keywords: "terminal cli shell bash flag console",
        run: () => window.dispatchEvent(new Event("minoway-open-terminal")),
      },
      {
        id: "toggle-sfx",
        group: "SYSTEM",
        label: "Toggle Procedural Web Audio SFX",
        hint: "AUDIO",
        keywords: "sound audio mute unmute sfx synth",
        run: () => {
          const muted = toggleSfxMute();
          showToast(muted ? "SFX Muted" : "SFX Enabled");
        },
      },
      {
        id: "copy-email",
        group: "SYSTEM",
        label: `Copy Contact Email (${site.email})`,
        hint: "CLIPBOARD",
        keywords: "email contact copy mail",
        run: () => {
          navigator.clipboard?.writeText(site.email).catch(() => {});
          showToast("Email copied to clipboard");
        },
      },
    ];

    const nav: PaletteAction[] = [
      {
        id: "nav-home",
        group: "NAVIGATION",
        label: "Go to Home",
        hint: "/",
        keywords: "home index landing",
        run: () => router.push("/"),
      },
      {
        id: "nav-writeups",
        group: "NAVIGATION",
        label: `Go to Writeup Archive (${writeups.length})`,
        hint: "/writeups",
        keywords: "writeups ctf archive list",
        run: () => router.push("/writeups"),
      },
      {
        id: "nav-about",
        group: "NAVIGATION",
        label: "Go to Operator Profile & Terminal",
        hint: "/about",
        keywords: "about stack profile terminal track",
        run: () => router.push("/about"),
      },
    ];

    const wu: PaletteAction[] = writeups
      .slice()
      .reverse()
      .map((item) => ({
        id: `wu-${item.slug}`,
        group: "WRITEUPS",
        label: item.title,
        hint: `${item.event} • ${item.category}`,
        keywords: `${item.title} ${item.event} ${item.category} ${item.tags.join(" ")}`,
        run: () => router.push(`/writeups/${item.slug}`),
      }));

    return [...sys, ...nav, ...wu];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    const openNow = () => {
      setOpen(true);
      setQuery("");
      playPaletteOpen();
      setTimeout(() => inputRef.current?.focus(), 20);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            playPaletteOpen();
            setTimeout(() => inputRef.current?.focus(), 20);
          }
          return next;
        });
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    window.addEventListener("minoway-open-palette", openNow);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("minoway-open-palette", openNow);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const execute = (action: PaletteAction | undefined) => {
    if (!action) return;
    playTick();
    setOpen(false);
    action.run();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      playTick();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      playTick();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(filtered[selectedIndex]);
    }
  };

  return (
    <>
      {toast ? <div className="cyber-toast">{toast}</div> : null}

      {open ? (
        <div
          className="palette-backdrop"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <div className="palette-window" onClick={(e) => e.stopPropagation()}>
            <div className="window-bar">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>
              <span>spotlight://command-launcher</span>
              <kbd className="mode-kbd">ESC</kbd>
            </div>

            <div className="palette-input-row">
              <span className="search-prompt">&gt;_</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command, mode, or CTF writeup..."
                className="palette-input"
              />
            </div>

            <div className="palette-list">
              {filtered.length === 0 ? (
                <div className="palette-empty">No matching command or writeup.</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => execute(item)}
                    className={`palette-item ${idx === selectedIndex ? "is-selected" : ""}`}
                  >
                    <div className="palette-item-left">
                      <span className="palette-group">{item.group}</span>
                      <span className="palette-label">{item.label}</span>
                    </div>
                    <span className="palette-hint">{item.hint}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}