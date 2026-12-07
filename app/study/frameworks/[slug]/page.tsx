import { notFound } from "next/navigation";
import { FRAMEWORKS, getFramework } from "@/lib/frameworks";
import MarkRead from "../../mark-read";

export function generateStaticParams() {
  return FRAMEWORKS.map((f) => ({ slug: f.slug }));
}

export default async function FrameworkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFramework(slug);
  if (!f) notFound();
  return (
    <>
      <p className="small"><a href="/study/frameworks" className="muted">Back to Frameworks</a></p>
      <h1>{f.name}</h1>
      <p className="lead muted">{f.tagline}</p>
      <div className="card"><b>When to use it</b><p className="small" style={{ margin: "6px 0 0" }}>{f.when}</p></div>

      <h2 style={{ marginTop: 24 }}>Steps</h2>
      <ol>
        {f.steps.map((s) => (
          <li key={s.title} style={{ marginBottom: 8 }}><b>{s.title}.</b> {s.detail}</li>
        ))}
      </ol>

      <h2>Example</h2>
      <div className="card"><p className="small" style={{ margin: 0 }}>{f.example}</p></div>

      <h2 style={{ marginTop: 24 }}>Common pitfalls</h2>
      <ul>{f.pitfalls.map((p) => <li key={p}>{p}</li>)}</ul>

      <div className="row" style={{ marginTop: 20 }}>
        <MarkRead id={"fw:" + f.slug} />
        <a className="btn ghost" href="/interview">Practice with it</a>
      </div>
    </>
  );
}
