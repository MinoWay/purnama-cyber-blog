import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { site } from "@/lib/site";
import { ModeController } from "@/components/ModeController";
import { BootLoader } from "@/components/BootLoader";
import { CyberCursor } from "@/components/CyberCursor";
import { NavLinks } from "@/components/NavLinks";
import { HeaderActions } from "@/components/HeaderActions";
import { CommandPalette } from "@/components/CommandPalette";
import { TerminalModal } from "@/components/CyberTerminal";
import { ParticleAtmosphere } from "@/components/ParticleAtmosphere";
import { ScrollTimeline } from "@/components/ScrollTimeline";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — CTF & Security Research`,
    template: `%s | ${site.name}`,
  },
  description:
    "Personal security notebook documenting CTF writeups, cryptography, Web/AppSec, and AI-assisted security workflows.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-mode="sekai" suppressHydrationWarning>
      <body>
        <BootLoader />
        <ScrollTimeline />
        <CyberCursor />
        <CommandPalette />
        <TerminalModal />
        <ParticleAtmosphere />
        <div className="hud-grid" aria-hidden="true" />

        <header className="site-header">
          <div className="nav-pill">
            <Link href="/" className="brand">
              <span className="brand-mark">MW</span>
              <div>
                <strong>{site.name}</strong>
                <small>Security Notebook</small>
              </div>
            </Link>

            <NavLinks />

            <div className="nav-controls">
              <HeaderActions />
              <ModeController />
            </div>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <p>{site.name} {"//"} 25:00 SEKAI &amp; HENSHIN CORE</p>
          <p>Offensive Security, Cryptography &amp; AppSec Notes</p>
        </footer>
      </body>
    </html>
  );
}