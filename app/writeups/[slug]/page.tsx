import Link from "next/link";
import { notFound } from "next/navigation";
import { Tag } from "@/components/Tag";
import { CodeBlock } from "@/components/CodeBlock";
import { WriteupToc, type TocItem } from "@/components/WriteupToc";
import { getWriteup, writeups } from "@/lib/writeups";

function toSectionId(heading: string, index: number) {
  const clean = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `sec-${index + 1}-${clean || "section"}`;
}

export function generateStaticParams() {
  return writeups.map((writeup) => ({ slug: writeup.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const writeup = getWriteup(params.slug);
  if (!writeup) return {};
  return {
    title: writeup.title,
    description: writeup.summary,
  };
}

export default function WriteupDetailPage({ params }: { params: { slug: string } }) {
  const writeup = getWriteup(params.slug);
  if (!writeup) notFound();

  const sectionEntries = writeup.sections.map((section, index) => ({
    ...section,
    id: toSectionId(section.heading, index),
  }));

  const tocItems: TocItem[] = sectionEntries.map((sec) => ({
    id: sec.id,
    label: sec.heading,
  }));

  if (writeup.evidenceImages && writeup.evidenceImages.length > 0) {
    tocItems.push({ id: "sec-evidence", label: "Evidence / screenshots" });
  }
  if (writeup.flag) {
    tocItems.push({ id: "sec-flag", label: "Flag" });
  }

  return (
    <>
      <section className="page-title">
        <Link href="/writeups" className="back-link">
          &lt;- Back to Writeups
        </Link>
        <div className="detail-meta-top">
          <span className="kicker">{writeup.event}</span>
          <span className="detail-pill">{writeup.category}</span>
          <span className="detail-pill">{writeup.difficulty}</span>
          {writeup.points ? <span className="detail-pill">{writeup.points} pts</span> : null}
        </div>
        <h1>{writeup.title}</h1>
        <p className="lead">{writeup.summary}</p>
        <div className="tag-row">
          {writeup.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </section>

      <section className="article-layout">
        <article className="article">
          {writeup.heroImage ? (
            <img
              className="article-hero"
              src={writeup.heroImage}
              alt={`${writeup.title} evidence screenshot`}
            />
          ) : null}

          <div className="pattern-box">
            <strong>Core pattern</strong>
            <p>{writeup.pattern}</p>
          </div>

          {sectionEntries.map((section) => (
            <section key={section.id} id={section.id} className="article-section">
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              {section.code ? (
                <CodeBlock
                  code={section.code}
                  label={section.heading.toLowerCase().includes("solver") ? "solver.py" : "code.sh"}
                />
              ) : null}
            </section>
          ))}

          {writeup.evidenceImages && writeup.evidenceImages.length > 0 ? (
            <section id="sec-evidence" className="article-section">
              <h2>Evidence / screenshots</h2>
              <div className="evidence-grid">
                {writeup.evidenceImages.map((image) => (
                  <figure className="evidence-card" key={image.src}>
                    <img src={image.src} alt={image.caption} />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          {writeup.flag ? (
            <div id="sec-flag" className="flag-box article-section">
              <strong>Flag</strong>
              <p>
                <code>{writeup.flag}</code>
              </p>
            </div>
          ) : null}
        </article>

        <aside className="article-sidebar">
          <WriteupToc items={tocItems} />

          <div className="aside meta-box">
            <span className="toc-kicker">CHALLENGE METADATA</span>
            <ul className="meta-list">
              <li>
                <span>Event</span>
                <strong>{writeup.event}</strong>
              </li>
              <li>
                <span>Category</span>
                <strong>{writeup.category}</strong>
              </li>
              {writeup.points ? (
                <li>
                  <span>Points</span>
                  <strong>{writeup.points}</strong>
                </li>
              ) : null}
              <li>
                <span>Difficulty</span>
                <strong>{writeup.difficulty}</strong>
              </li>
            </ul>
            <p className="aside-note">
              Educational CTF/lab content only. Do not test systems without explicit permission.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}