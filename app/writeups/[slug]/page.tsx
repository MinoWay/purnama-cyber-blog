import { notFound } from "next/navigation";
import { Tag } from "@/components/Tag";
import { getWriteup, writeups } from "@/lib/writeups";

export function generateStaticParams() {
  return writeups.map((writeup) => ({ slug: writeup.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const writeup = getWriteup(params.slug);
  if (!writeup) return {};
  return {
    title: writeup.title,
    description: writeup.summary
  };
}

export default function WriteupDetailPage({ params }: { params: { slug: string } }) {
  const writeup = getWriteup(params.slug);
  if (!writeup) notFound();

  return (
    <>
      <section className="page-title">
        <span className="kicker">{writeup.event}</span>
        <h1>{writeup.title}</h1>
        <p className="lead">{writeup.summary}</p>
        <div className="tag-row">
          {writeup.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
        </div>
      </section>
      <section className="article-layout">
        <article className="article">
          {writeup.heroImage ? <img className="article-hero" src={writeup.heroImage} alt={`${writeup.title} evidence screenshot`} /> : null}

          <div className="pattern-box">
            <strong>Core pattern</strong>
            <p>{writeup.pattern}</p>
          </div>

          {writeup.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets ? (
                <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              ) : null}
              {section.code ? <pre><code>{section.code}</code></pre> : null}
            </section>
          ))}

          {writeup.evidenceImages && writeup.evidenceImages.length > 0 ? (
            <section>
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
            <div className="flag-box">
              <strong>Flag</strong>
              <p><code>{writeup.flag}</code></p>
            </div>
          ) : null}
        </article>
        <aside className="aside">
          <h3>Challenge metadata</h3>
          <ul>
            <li><strong>Event:</strong> {writeup.event}</li>
            <li><strong>Category:</strong> {writeup.category}</li>
            {writeup.points ? <li><strong>Points:</strong> {writeup.points}</li> : null}
            <li><strong>Difficulty:</strong> {writeup.difficulty}</li>
            <li><strong>Pattern:</strong> {writeup.pattern}</li>
          </ul>
          <p className="muted">Educational CTF/lab content only. Do not test systems without explicit permission.</p>
        </aside>
      </section>
    </>
  );
}
