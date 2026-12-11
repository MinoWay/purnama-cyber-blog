import Link from "next/link";
import { site } from "@/lib/site";
import { writeups } from "@/lib/writeups";
import { CyberTerminal } from "@/components/CyberTerminal";

export const metadata = {
  title: "About",
  description: `About ${site.name} and the focus of this security notebook.`,
};

export default function AboutPage() {
  const categoryCount = new Set(writeups.map((item) => item.category)).size;
  const eventCount = new Set(writeups.map((item) => item.event)).size;

  const tracks = [
    {
      num: "01",
      title: "Web & AppSec",
      desc: "Vulnerability mechanics, PortSwigger labs, manual HTTP/Burp analysis, and structured writeups.",
      tags: ["Burp Suite", "PortSwigger", "HTTP Mechanics"],
    },
    {
      num: "02",
      title: "CTF Depth",
      desc: "Web exploitation, cryptography, reverse engineering, forensics, and binary fundamentals.",
      tags: ["Cryptography", "Reverse Engineering", "Forensics"],
    },
    {
      num: "03",
      title: "AI Security",
      desc: "Automated auditing workflows, LLM security research, and defensive tooling within strict legal scope.",
      tags: ["Python / Rust", "LLM Security", "Defensive Tooling"],
    },
  ];

  return (
    <>
      <section className="page-title">
        <span className="kicker">&lt;Operator Profile /&gt;</span>
        <h1>About {site.name}</h1>
        <p className="lead">
          Personal lab notebook documenting CTF writeups, Web/AppSec mechanics, and experiments
          around AI-assisted security workflows.
        </p>

        <div className="about-stats">
          <div className="stat-box">
            <span className="stat-label">WRITEUPS LOGGED</span>
            <strong className="stat-value">{String(writeups.length).padStart(2, "0")}</strong>
          </div>
          <div className="stat-box">
            <span className="stat-label">DOMAINS</span>
            <strong className="stat-value">{String(categoryCount).padStart(2, "0")}</strong>
          </div>
          <div className="stat-box">
            <span className="stat-label">CTF EVENTS</span>
            <strong className="stat-value">{String(eventCount).padStart(2, "0")}</strong>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">&lt;Interactive Shell /&gt;</span>
            <h2>Operator Terminal</h2>
          </div>
        </div>
        <CyberTerminal />
      </section>

      <section className="section grid two">
        <div className="retro-card">
          <div className="window-bar">
            <div className="window-dots">
              <span />
              <span />
              <span />
            </div>
            <span>focus://objectives.cfg</span>
          </div>
          <div className="about-window-body">
            <h3>Focus</h3>
            <p>
              Building solid fundamentals in Web Security, Python/Rust tooling, Burp Suite workflows,
              and reverse engineering before scaling into automated AI security systems.
            </p>
          </div>
        </div>

        <div className="retro-card">
          <div className="window-bar">
            <div className="window-dots">
              <span />
              <span />
              <span />
            </div>
            <span>protocol://methodology.md</span>
          </div>
          <div className="about-window-body">
            <h3>Format</h3>
            <p>
              Notes are kept concise and reproducible: root cause, exploitation path, proof of concept,
              and defensive mitigation.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="kicker">&lt;Progression /&gt;</span>
            <h2>Research Track</h2>
          </div>
        </div>

        <div className="track-list">
          {tracks.map((track) => (
            <div className="track-card" key={track.num}>
              <div className="track-num">{track.num}</div>
              <div className="track-main">
                <h3>{track.title}</h3>
                <p>{track.desc}</p>
                <div className="tag-row">
                  {track.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="retro-card">
          <div className="window-bar">
            <div className="window-dots">
              <span />
              <span />
              <span />
            </div>
            <span>comms://contact.sh</span>
          </div>
          <div className="about-window-body contact-row">
            <div>
              <h3>Contact</h3>
              <p>
                Reach out via email at <code className="email-chip">{site.email}</code>.
              </p>
            </div>
            <Link href="/writeups" className="btn-primary">
              Browse Writeups ({writeups.length})
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}