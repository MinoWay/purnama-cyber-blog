import Link from "next/link";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Go to homepage">
        <span className="brand-mark">MW</span>
        <span>
          <strong>{site.name}</strong>
          <small>{site.handle}</small>
        </span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}