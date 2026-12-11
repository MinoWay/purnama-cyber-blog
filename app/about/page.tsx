import { site } from "@/lib/site";

export const metadata = {
  title: "About",
  description: `About ${site.name} and the focus of this security notebook.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="page-title">
        <span className="kicker">~/about</span>
        <h1>About {site.name}</h1>
        <p>
          Personal lab notebook documenting CTF writeups, Web/AppSec mechanics, and experiments
          around AI-assisted security workflows.
        </p>
      </section>

      <section className="section grid two">
        <div className="card">
          <h3>Focus</h3>
          <p>
            Building solid fundamentals in Web Security, Python/Rust tooling, Burp Suite workflows,
            and reverse engineering before scaling into automated AI security systems.
          </p>
        </div>
        <div className="card">
          <h3>Format</h3>
          <p>
            Notes are kept concise and reproducible: root cause, exploitation path, proof of concept,
            and defensive mitigation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Track</h2>
        </div>
        <div className="timeline">
          <div className="timeline-item">
            <strong>01 - Web & AppSec:</strong> Vulnerability mechanics, PortSwigger labs, manual HTTP/Burp analysis, and structured writeups.
          </div>
          <div className="timeline-item">
            <strong>02 - CTF Depth:</strong> Web exploitation, cryptography, reverse engineering, forensics, and binary fundamentals.
          </div>
          <div className="timeline-item">
            <strong>03 - AI Security:</strong> Automated auditing workflows, LLM security research, and defensive tooling within strict legal scope.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="card">
          <h3>Contact</h3>
          <p>
            Reach out via email at <code>{site.email}</code>.
          </p>
        </div>
      </section>
    </>
  );
}