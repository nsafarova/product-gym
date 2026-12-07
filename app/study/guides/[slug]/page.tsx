import { notFound } from "next/navigation";
import { GUIDES, getGuide } from "@/lib/guides";
import { getFramework } from "@/lib/frameworks";
import MarkRead from "../../mark-read";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  return (
    <>
      <p className="small"><a href="/study" className="muted">Back to Study</a></p>
      <div className="row" style={{ gap: 6, marginBottom: 12 }}>
        {GUIDES.map((x) => (
          <a key={x.slug} href={`/study/guides/${x.slug}`} className={"pill"} style={x.slug === g.slug ? { background: "var(--accent)", color: "#fff" } : undefined}>
            {x.title.replace(" Answers", "")}
          </a>
        ))}
      </div>
      <h1>{g.title}</h1>
      <p className="lead muted">{g.intro}</p>

      <h2>What it looks like</h2>
      <ul>{g.looksLike.map((x) => <li key={x}>{x}</li>)}</ul>

      <h2>How to answer</h2>
      <ol>{g.approach.map((s) => <li key={s.title} style={{ marginBottom: 8 }}><b>{s.title}.</b> {s.detail}</li>)}</ol>
      <p className="small muted">{g.timing}</p>

      <h2>Frameworks to use</h2>
      <div className="row" style={{ gap: 6 }}>
        {g.frameworks.map((s) => {
          const f = getFramework(s);
          return f ? <a key={s} className="pill" href={`/study/frameworks/${s}`}>{f.name}</a> : null;
        })}
      </div>

      <h2 style={{ marginTop: 24 }}>A strong answer</h2>
      <div className="card">
        <p className="small muted"><b>Question:</b> {g.strongExample.prompt}</p>
        <p className="small" style={{ margin: 0 }}>{g.strongExample.answer}</p>
      </div>
      <h3 style={{ marginTop: 14 }}>Why it works</h3>
      <ul>{g.strongExample.why.map((x) => <li key={x}>{x}</li>)}</ul>

      <h2>Common mistakes</h2>
      <ul>{g.mistakes.map((x) => <li key={x}>{x}</li>)}</ul>

      <h2>Self check</h2>
      <ul style={{ listStyle: "none", paddingLeft: 0 }}>{g.checklist.map((x) => <li key={x}>☐ {x}</li>)}</ul>

      <div className="row" style={{ marginTop: 20 }}>
        <MarkRead id={"guide:" + g.slug} />
        <a className="btn ghost" href="/interview">Practice this type</a>
      </div>
    </>
  );
}
