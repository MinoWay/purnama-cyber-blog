import Link from "next/link";
import { writeups } from "@/lib/writeups";
import { site } from "@/lib/site";
import { HeroVisual } from "@/components/HeroVisual";
import { KineticMarquee, MotionReveal } from "@/components/MotionReveal";
import { CipherText } from "@/components/CipherText";

export default function HomePage() {
  const recentWriteups = writeups.slice().reverse().slice(0, 6);

  return (
    <>
      <section className="hero-split">
        <div className="hero-copy">
          <span className="kicker ae-stagger ae-s1">&lt;CTF &amp; Security Research /&gt;</span>
          <CipherText
            text={site.name}
            as="h1"
            className="hero-title ae-stagger ae-s2"
            scrambleOnMount
          />
          <p className="hero-lead ae-stagger ae-s3">
            Informatics undergraduate focusing on Offensive Security, Cryptography,
            Web/AppSec, and AI-assisted security tooling. A structured archive of CTF
            writeups, root-cause mechanics, and solver scripts.
          </p>
          <div className="hero-actions ae-stagger ae-s4">
            <Link href="/writeups" className="btn-primary">
              Explore Writeups ({writeups.length})
            </Link>
            <Link href="/about" className="button">
              About &amp; Stack
            </Link>
          </div>
        </div>

        <div className="ae-stagger ae-s3">
          <HeroVisual />
        </div>
      </section>

      <KineticMarquee />

      <section className="section">
        <MotionReveal>
          <div className="section-head">
            <div>
              <span className="kicker">&lt;Recent Logs /&gt;</span>
              <h2>Latest Writeups</h2>
            </div>
            <Link href="/writeups" className="button">
              View All ({writeups.length})
            </Link>
          </div>
        </MotionReveal>

        <div className="retro-grid">
          {recentWriteups.map((item, index) => (
            <MotionReveal key={item.slug} delay={index * 70}>
              <Link href={`/writeups/${item.slug}`} className="retro-card">
                <div className="window-bar">
                  <div className="window-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="window-meta">
                    {item.event} - {item.category}
                  </span>
                </div>

                <div className="retro-card-body">
                  <div className="retro-card-top">
                    <span className="badge-diff">{item.difficulty}</span>
                    {item.points ? <span className="badge-pts">{item.points} pts</span> : null}
                  </div>
                  <h3 className="retro-card-title">{item.title}</h3>
                  <p className="retro-card-summary">{item.summary}</p>
                  <div className="retro-card-footer">
                    <div className="tag-row">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="read-more">Read &gt;</span>
                  </div>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>
    </>
  );
}