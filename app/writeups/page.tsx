import { writeups } from "@/lib/writeups";
import { WriteupExplorer } from "@/components/WriteupExplorer";

export const metadata = {
  title: "CTF Writeup Library",
  description: "CTF writeups covering cryptography, web exploitation, and security learning notes.",
};

export default function WriteupsPage() {
  return (
    <>
      <section className="page-title">
        <span className="kicker">&lt;CTF Writeup Library /&gt;</span>
        <h1>Writeups &amp; Research Notes</h1>
        <p className="lead">
          Structured archive of CTF challenges, root-cause mechanics, solver scripts,
          and defensive takeaways. Filter by category, tag, or vulnerability pattern.
        </p>
      </section>

      <section className="section">
        <WriteupExplorer items={writeups} />
      </section>
    </>
  );
}