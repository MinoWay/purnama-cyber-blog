import Link from "next/link";
import { writeups } from "@/lib/writeups";
import { site } from "@/lib/site";

export default function HomePage() {
  const recentWriteups = writeups.slice(0, 6);

  return (
    <>
      <section className="intro">
        <span className="kicker">~/notes</span>
        <h1>{site.name}</h1>
        <p>
          Informatics undergraduate focusing on Offensive Security, Web/AppSec, and AI-assisted
          security tooling. This site is a minimal log of CTF writeups, vulnerability mechanics,
          and technical experiments.
        </p>
        <div className="inline-links">
          <Link href="/writeups">All writeups ({writeups.length})</Link>
          <Link href="/about">About</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Recent Writeups</h2>
          <Link href="/writeups" className="button">Archive →</Link>
        </div>

        <div className="post-list">
          {recentWriteups.map((item) => (
            <Link href={`/writeups/${item.slug}`} className="post-row" key={item.slug}>
              <div className="post-meta">{item.category}</div>
              <div>
                <div className="post-title">{item.title}</div>
                <div className="post-summary">
                  {item.event} — {item.summary}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}