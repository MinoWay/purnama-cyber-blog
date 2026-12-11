import Link from "next/link";
import { Tag } from "@/components/Tag";
import { writeups } from "@/lib/writeups";

export const metadata = {
  title: "CTF Writeup Library",
  description: "CTF writeups covering cryptography, web exploitation, and security learning notes."
};

export default function WriteupsPage() {
  return (
    <>
      <section className="page-title">
        <span className="kicker">CTF Writeup Library</span>
        <h1>Writeups I have documented.</h1>
        <p className="lead">
          This page lists the CTF writeups currently available in the blog. Each detail page keeps the challenge context,
          evidence screenshots, vulnerability reasoning, solver logic, and defensive takeaway together.
        </p>
      </section>

      <section className="section compact-section">
        <div className="panel library-panel">
          <div className="section-head inside-panel">
            <div>
              <span className="kicker">Available notes</span>
              <h2>WU list</h2>
            </div>
            <p className="muted">Seeded from LA CTF writeup material. Add new CTFs here later.</p>
          </div>
          <div className="library-list">
            {writeups.map((item, index) => (
              <Link href={`/writeups/${item.slug}`} className="library-item" key={item.slug}>
                <span className="library-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="library-main">
                  <strong>{item.title}</strong>
                  <small>{item.event} • {item.category} • {item.points ? `${item.points} pts • ` : ""}{item.difficulty}</small>
                </span>
                <span className="library-pattern">{item.pattern}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">Cards</span>
            <h2>Browse by challenge</h2>
            <p>Use the cards when you want a quick visual scan by category and tag.</p>
          </div>
        </div>
        <div className="grid">
          {writeups.map((item) => (
            <Link href={`/writeups/${item.slug}`} className="card" key={item.slug}>
              <div className="card-meta"><span>{item.event}</span><span>•</span><span>{item.category}</span><span>•</span><span>{item.difficulty}</span></div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="tag-row">{item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
