"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { ModeController } from "./ModeController";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="nav-pill">
        <Link href="/" className="brand" aria-label="Go to homepage">
          <span className="brand-mark">MW</span>
          <span>
            <strong>{site.name}</strong>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {site.nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "active" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <ModeController />
      </div>
    </header>
  );
}