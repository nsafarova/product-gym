"use client";
import { useStudy } from "@/lib/study";
import { FRAMEWORKS } from "@/lib/frameworks";
import { GUIDES } from "@/lib/guides";

export default function Hub() {
  const { done } = useStudy();
  const has = (id: string) => done.includes(id);
  const steps = [
    { n: 1, title: "How PM interviews work", href: "/study/process", ids: ["process"], note: "Stages, round types, what is scored, a 4 week plan." },
    { n: 2, title: "Frameworks library", href: "/study/frameworks", ids: FRAMEWORKS.map((f) => "fw:" + f.slug), note: `${FRAMEWORKS.length} frameworks with steps, examples, and pitfalls.` },
    { n: 3, title: "Answer guides", href: "/study/guides/product-sense", ids: GUIDES.map((g) => "guide:" + g.slug), note: "How to answer each question type, with a model answer." },
    { n: 4, title: "PM glossary", href: "/study/glossary", ids: ["glossary"], note: "Searchable A to Z of key PM terms, filterable by pillar." },
    { n: 5, title: "Resources", href: "/study/resources", ids: ["resources"], note: "Verified books, newsletters, podcasts, talks, practice tools and people to follow." },
    { n: 6, title: "Cheat sheet", href: "/study/cheatsheet", ids: ["cheatsheet"], note: "One page to review the night before." },
  ];
  const all = steps.flatMap((s) => s.ids);
  const count = all.filter(has).length;
  const pct = Math.round((count / all.length) * 100);
  const ready = pct >= 60;
  return (
    <>
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <b>Study progress</b>
          <span className="muted small">{count} of {all.length} read</span>
        </div>
        <div style={{ height: 10, background: "var(--accent-soft)", borderRadius: 999, marginTop: 10 }}>
          <div style={{ width: pct + "%", height: 10, background: "var(--accent)", borderRadius: 999 }} />
        </div>
      </div>
      <div className="grid">
        {steps.map((s) => {
          const c = s.ids.filter(has).length;
          return (
            <a key={s.n} href={s.href} className="card link">
              <span className="pill">Step {s.n}</span>
              <h2 style={{ marginTop: 10 }}>{s.title}</h2>
              <p className="muted small">{s.note}</p>
              <span className="small muted">{c} of {s.ids.length} read</span>
            </a>
          );
        })}
      </div>
      <div className="card" style={{ marginTop: 14 }}>
        <h2>Then practice, then mock</h2>
        <p className="muted small">
          {ready
            ? "You have covered enough to start. Practice single questions, then run a full mock."
            : "Read at least the process page, a few frameworks, and the guide for your weakest type before your first mock. You can still start any time."}
        </p>
        <div className="row">
          <a className="btn" href="/interview">Practice questions</a>
          <a className="btn ghost" href="/mock">Full mock interview</a>
        </div>
      </div>
    </>
  );
}
