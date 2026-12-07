import { notFound } from "next/navigation";
import { LEVELS, questionsForLevel, TYPE_LABEL } from "@/lib/content";

export function generateStaticParams() {
  return LEVELS.map((l) => ({ level: String(l.id) }));
}

export default async function LevelPage({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  const lvl = LEVELS.find((l) => String(l.id) === level);
  if (!lvl) notFound();
  const qs = questionsForLevel(lvl.id);

  return (
    <>
      <section className="hero" style={{ paddingBottom: 8 }}>
        <a href="/learn" className="muted small">← Roadmap</a>
        <h1 style={{ marginTop: 8 }}>Level {lvl.id}: {lvl.title}</h1>
        <p className="lead">{lvl.blurb}</p>
      </section>

      <section>
        {lvl.lesson.map((s) => (
          <div className="card" key={s.heading} style={{ marginBottom: 12 }}>
            <h3>{s.heading}</h3>
            <p style={{ margin: 0 }}>{s.body}</p>
          </div>
        ))}
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Practice questions</h2>
        <div className="grid">
          {qs.map((q) => (
            <a key={q.id} href={`/interview?q=${q.id}`} className="card link">
              <span className="pill">{TYPE_LABEL[q.type]}</span>
              <p style={{ margin: "10px 0 0" }}>{q.prompt}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
