import { CRITERIA } from "@/lib/content";
import type { Review } from "@/lib/store";

type Data = { scores: Record<string, number>; tips: string[]; sample: string; review?: Review };

export default function ReviewView({ d, sampleTitle = "Your answer, improved" }: { d: Data; sampleTitle?: string }) {
  const r = d.review;
  return (
    <>
      {r?.summary && (
        <div className="card" style={{ marginTop: 12 }}>
          <p style={{ margin: 0 }}>{r.summary}</p>
        </div>
      )}

      <div className="card" style={{ marginTop: 12 }}>
        <h3>Why you got these scores</h3>
        {CRITERIA.map((c) => {
          const s = d.scores[c.key] ?? 1;
          const why = r?.reasons?.[c.key];
          return (
            <div className="crit" key={c.key}>
              <div className="crit-top"><span>{c.label}</span><span>{s} / 5</span></div>
              <div className="bar" role="progressbar" aria-valuenow={s} aria-valuemin={0} aria-valuemax={5} aria-label={c.label}>
                <i style={{ width: `${(s / 5) * 100}%` }} />
              </div>
              {why && <p className="small muted" style={{ margin: "6px 0 0" }}>{why}</p>}
            </div>
          );
        })}
      </div>

      {r && r.strengths.length > 0 && (
        <div className="card" style={{ marginTop: 12 }}>
          <h3>What worked</h3>
          <ul className="clean">{r.strengths.map((t, i) => <li key={i}>✓ {t}</li>)}</ul>
        </div>
      )}

      {r && r.mistakes.length > 0 && (
        <div className="card" style={{ marginTop: 12 }}>
          <h3>Mistakes to fix</h3>
          {r.mistakes.map((m, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              {m.quote && (
                <p className="small" style={{ margin: "0 0 4px", padding: "6px 10px", background: "var(--accent-soft)", borderRadius: 8 }}>
                  “{m.quote}”
                </p>
              )}
              <p className="small" style={{ margin: "0 0 4px" }}><b>Problem:</b> {m.problem}</p>
              <p className="small" style={{ margin: 0, color: "#1a7f56" }}><b>Try:</b> {m.fix}</p>
            </div>
          ))}
        </div>
      )}

      <div className="card" style={{ marginTop: 12 }}>
        <h3>Next steps</h3>
        <ul className="clean">{d.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </div>

      {d.sample && (
        <div className="card" style={{ marginTop: 12 }}>
          <h3>{sampleTitle}</h3>
          <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{d.sample}</p>
        </div>
      )}
    </>
  );
}
