import { LEVELS, questionsForLevel } from "@/lib/content";

export default function Roadmap() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 8 }}>
        <h1>Roadmap</h1>
        <p className="lead">Three levels. Read the short lesson, then practice the questions for that level.</p>
      </section>
      <div className="grid">
        {LEVELS.map((l) => (
          <a key={l.id} href={`/learn/${l.id}`} className="card link">
            <span className="pill">Level {l.id}</span>
            <h2 style={{ marginTop: 10 }}>{l.title}</h2>
            <p className="muted small">{l.blurb}</p>
            <span className="small muted">{questionsForLevel(l.id).length} practice questions</span>
          </a>
        ))}
      </div>
    </>
  );
}
