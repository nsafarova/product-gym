import { CRITERIA } from "@/lib/content";
import type { Review, FollowUp } from "@/lib/store";
import type { Delivery } from "@/lib/delivery";

type Data = { scores: Record<string, number>; tips: string[]; sample: string; review?: Review };

export function DeliveryView({ v }: { v: Delivery }) {
  const mins = `${Math.floor(v.seconds / 60)}:${String(v.seconds % 60).padStart(2, "0")}`;
  return (
    <div className="card" style={{ marginTop: 12 }}>
      <h3>How you sounded</h3>
      <div className="stats">
        <div className="stat"><b>{mins}</b><span className="small muted">speaking time</span></div>
        <div className="stat"><b>{v.wpm}</b><span className="small muted">words per minute</span></div>
        <div className="stat"><b>{v.fillerTotal}</b><span className="small muted">filler words</span></div>
        <div className="stat"><b>{v.structureFirst ? "Yes" : "No"}</b><span className="small muted">structure up front</span></div>
      </div>
      {v.fillers.length > 0 && (
        <p className="small muted" style={{ marginTop: 0 }}>
          Fillers: {v.fillers.map((f) => `"${f.word}" ×${f.count}`).join(", ")}. Speech to text drops some "um"s, so the real count may be higher.
        </p>
      )}
      <ul className="clean">{v.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
    </div>
  );
}

export function FollowUpItem({ f, n }: { f: FollowUp; n: number }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <p style={{ margin: "0 0 6px" }}><b>Follow up {n}:</b> {f.q}</p>
      <p className="small" style={{ margin: "0 0 6px", whiteSpace: "pre-wrap", padding: "6px 10px", background: "var(--accent-soft)", borderRadius: 8 }}>{f.reply}</p>
      <p className="small" style={{ margin: "0 0 6px" }}>
        <span className={`verdict ${f.verdict}`}>{f.verdict === "strong" ? "Strong" : f.verdict === "ok" ? "Okay" : "Needs work"}</span> {f.feedback}
      </p>
      {f.better && <p className="small" style={{ margin: 0, color: "#1a7f56" }}><b>Stronger reply:</b> {f.better}</p>}
    </div>
  );
}

export default function ReviewView({ d, sampleTitle = "Your answer, improved", hideFollowups = false }: { d: Data; sampleTitle?: string; hideFollowups?: boolean }) {
  const r = d.review;
  return (
    <>
      {r?.plan && (
        <div className="card" style={{ marginTop: 12 }}>
          <h3>Your plan</h3>
          <p className="small" style={{ margin: 0, whiteSpace: "pre-wrap" }}>{r.plan}</p>
          {r.planCheck && <p className="small" style={{ margin: "8px 0 0" }}><b>Plan vs answer:</b> {r.planCheck}</p>}
        </div>
      )}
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

      {r?.delivery && <DeliveryView v={r.delivery} />}

      <div className="card" style={{ marginTop: 12 }}>
        <h3>Next steps</h3>
        <ul className="clean">{d.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </div>

      {!hideFollowups && r?.followups && r.followups.length > 0 && (
        <div className="card" style={{ marginTop: 12 }}>
          <h3>Follow up questions</h3>
          {r.followups.map((f, i) => <FollowUpItem key={i} f={f} n={i + 1} />)}
        </div>
      )}

      {d.sample && (
        <div className="card" style={{ marginTop: 12 }}>
          <h3>{sampleTitle}</h3>
          <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{d.sample}</p>
        </div>
      )}
    </>
  );
}
