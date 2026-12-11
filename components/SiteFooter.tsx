import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} {site.name}</p>
      <p className="muted">All writeups and lab notes are for educational and defensive research only.</p>
    </footer>
  );
}