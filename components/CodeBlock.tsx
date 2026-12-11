"use client";

import { useState } from "react";

export function CodeBlock({ code, label = "snippet" }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-window">
      <div className="window-bar">
        <div className="window-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="code-label">{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className={`copy-btn ${copied ? "copied" : ""}`}
          aria-label="Copy code snippet"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}