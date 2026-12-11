"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { writeups } from "@/lib/writeups";
import { site } from "@/lib/site";
import { playSuccessChime, playTick, setSfxMuted } from "@/lib/sound";

interface LogLine {
  id: number;
  type: "cmd" | "out" | "accent";
  text: string;
}

const INITIAL_LOGS: LogLine[] = [
  { id: 1, type: "accent", text: "MinoWay Security Shell v2.5 // Type 'help' for available commands." },
];

const CIPHER_CHALLENGE = "aGxranJkfF4XEBUVelcUQRZXelcVFVFY";
const EXPECTED_FLAG = "MINOWAY{2500_r1d3r_r00t}";

export function CyberTerminal({ onClose }: { onClose?: () => void }) {
  const router = useRouter();
  const [logs, setLogs] = useState<LogLine[]>(INITIAL_LOGS);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [logs]);

  const appendLogs = (entries: Omit<LogLine, "id">[]) => {
    setLogs((prev) => [
      ...prev,
      ...entries.map((entry, i) => ({ ...entry, id: Date.now() + i + Math.random() })),
    ]);
  };

  const handleCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    playTick();
    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const argRaw = args.join(" ");
    const argStr = argRaw.toLowerCase();

    const nextOut: Omit<LogLine, "id">[] = [{ type: "cmd", text: `operator@minoway:~$ ${trimmed}` }];

    if (cmd === "help") {
      nextOut.push(
        { type: "out", text: "Available commands:" },
        { type: "out", text: "  whoami          - Display operator profile & focus" },
        { type: "out", text: "  ls              - List documented CTF writeups" },
        { type: "out", text: "  open <num|slug> - Open a writeup by index or slug" },
        { type: "out", text: "  sekai           - Switch UI to 25:00 // SEKAI mode" },
        { type: "out", text: "  henshin         - Switch UI to HENSHIN // CORE mode" },
        { type: "out", text: "  sfx <on|off>    - Enable or mute Web Audio SFX" },
        { type: "out", text: "  challenge       - Inspect hidden crypto CTF mission" },
        { type: "out", text: "  submit <flag>   - Verify decrypted flag for ROOT badge" },
        { type: "out", text: "  cat flag.txt    - Read restricted flag file" },
        { type: "out", text: "  clear           - Clear terminal output" }
      );
    } else if (cmd === "whoami") {
      const isRoot =
        typeof window !== "undefined" &&
        localStorage.getItem("minoway-root-verified") === "1";
      nextOut.push(
        {
          type: "accent",
          text: `${site.name} // ${isRoot ? "ROOT_VERIFIED Operator" : "Informatics & Security Researcher"}`,
        },
        { type: "out", text: "Focus: Offensive Security, Cryptography, Web/AppSec, AI Security Tooling" },
        { type: "out", text: `Comms: ${site.email}` }
      );
    } else if (cmd === "ls") {
      const reversed = writeups.slice().reverse();
      reversed.forEach((w, idx) => {
        nextOut.push({
          type: "out",
          text: `[${String(idx + 1).padStart(2, "0")}] ${w.slug}  (${w.event} - ${w.category})`,
        });
      });
      nextOut.push({ type: "accent", text: "Tip: Run 'open 1' or 'open <slug>' to read a writeup." });
    } else if (cmd === "open") {
      const reversed = writeups.slice().reverse();
      const num = Number.parseInt(argStr, 10);
      const target =
        !Number.isNaN(num) && num >= 1 && num <= reversed.length
          ? reversed[num - 1]
          : reversed.find((w) => w.slug.toLowerCase().includes(argStr));

      if (!argStr || !target) {
        nextOut.push({ type: "out", text: "Usage: open <number|slug>. Run 'ls' first." });
      } else {
        nextOut.push({ type: "accent", text: `Routing to /writeups/${target.slug}...` });
        setTimeout(() => {
          onClose?.();
          router.push(`/writeups/${target.slug}`);
        }, 320);
      }
    } else if (cmd === "sekai") {
      window.dispatchEvent(new CustomEvent("minoway-set-mode", { detail: "sekai" }));
      nextOut.push({ type: "accent", text: "Theme synchronized -> 25:00 // EMPTY SEKAI" });
    } else if (cmd === "henshin") {
      window.dispatchEvent(new CustomEvent("minoway-set-mode", { detail: "henshin" }));
      nextOut.push({ type: "accent", text: "Driver engaged -> HENSHIN // RIDER CORE" });
    } else if (cmd === "sfx") {
      if (argStr === "on") {
        setSfxMuted(false);
        playTick();
        nextOut.push({ type: "accent", text: "Web Audio SFX: ENABLED" });
      } else if (argStr === "off") {
        setSfxMuted(true);
        nextOut.push({ type: "out", text: "Web Audio SFX: MUTED" });
      } else {
        nextOut.push({ type: "out", text: "Usage: sfx on | sfx off" });
      }
    } else if (cmd === "challenge") {
      nextOut.push(
        { type: "accent", text: "[CRYPTO MISSION // OPERATION 25:00]" },
        { type: "out", text: `Ciphertext (Base64): ${CIPHER_CHALLENGE}` },
        { type: "out", text: "Encryption: Base64( plaintext XOR 0x25 )" },
        { type: "out", text: "Decrypt the payload and run: submit MINOWAY{...}" }
      );
    } else if (cmd === "submit") {
      if (!argRaw) {
        nextOut.push({ type: "out", text: "Usage: submit MINOWAY{...}" });
      } else if (argRaw.trim() === EXPECTED_FLAG) {
        localStorage.setItem("minoway-root-verified", "1");
        window.dispatchEvent(new Event("minoway-root-change"));
        playSuccessChime();
        nextOut.push(
          { type: "accent", text: "ACCESS GRANTED // Flag verified!" },
          { type: "accent", text: "Privilege escalated: ROOT_VERIFIED badge unlocked in navbar." }
        );
      } else {
        nextOut.push({ type: "out", text: "INVALID FLAG // Check your XOR key (0x25) and try again." });
      }
    } else if (cmd === "cat" && argStr === "flag.txt") {
      nextOut.push({
        type: "accent",
        text: "MINOWAY{2500_n1ghtc0rd_x_r1d3r_0v3rdr1v3}  // Try 'challenge' for root escalation",
      });
    } else if (cmd === "clear") {
      setLogs(INITIAL_LOGS);
      setInput("");
      return;
    } else {
      nextOut.push({
        type: "out",
        text: `sh: command not found: ${cmd}. Type 'help' for available commands.`,
      });
    }

    appendLogs(nextOut);
    setInput("");
  };

  return (
    <div className="retro-card cli-window" onClick={() => inputRef.current?.focus()}>
      <div className="window-bar">
        <div className="window-dots">
          <span />
          <span />
          <span />
        </div>
        <span>bash://operator@minoway</span>
        {onClose ? (
          <button type="button" onClick={onClose} className="search-clear">
            CLOSE
          </button>
        ) : null}
      </div>

      <div ref={bodyRef} className="cli-body">
        {logs.map((line) => (
          <div key={line.id} className={`cli-line cli-${line.type}`}>
            {line.text}
          </div>
        ))}

        <form
          className="cli-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleCommand(input);
          }}
        >
          <span className="cli-prompt">operator@minoway:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="cli-input"
            placeholder="type 'help' or 'challenge'..."
            aria-label="Terminal command input"
          />
        </form>
      </div>
    </div>
  );
}

export function TerminalModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const openModal = () => {
      playTick();
      setOpen(true);
    };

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
      if (e.key === "`" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    window.addEventListener("minoway-open-terminal", openModal);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("minoway-open-terminal", openModal);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="palette-backdrop"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Terminal"
    >
      <div className="cli-modal-box" onClick={(e) => e.stopPropagation()}>
        <CyberTerminal onClose={() => setOpen(false)} />
      </div>
    </div>
  );
}