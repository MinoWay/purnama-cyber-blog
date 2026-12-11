"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CHARS = "0123456789ABCDEF#$%&*@/\\";

export function CipherText({
  text,
  as: Tag = "span",
  className = "",
  scrambleOnMount = false,
}: {
  text: string;
  as?: "h1" | "h2" | "span";
  className?: string;
  scrambleOnMount?: boolean;
}) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    let step = 0;

    timerRef.current = window.setInterval(() => {
      step += 0.45;
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < step) return text[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplay(next);

      if (step >= text.length && timerRef.current) {
        window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 26);
  }, [text]);

  useEffect(() => {
    if (scrambleOnMount) {
      const t = window.setTimeout(runScramble, 180);
      return () => window.clearTimeout(t);
    }
  }, [scrambleOnMount, runScramble]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <Tag className={className} onMouseEnter={runScramble}>
      {display}
    </Tag>
  );
}