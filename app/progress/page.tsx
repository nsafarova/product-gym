"use client";

import { CRITERIA, TYPE_LABEL, type QType } from "@/lib/content";
import { useAttempts, streak, xp } from "@/lib/store";
import { useStudy } from "@/lib/study";
import { badges, levelFor, points, LEVELS } from "@/lib/badges";

export default function Progress() {
  const { attempts, clear, ready, user, cloud } = useAttempts();
  const study = useStudy();

  if (!ready || !study.ready) return <p className="muted" style={{ paddingTop: 40 }}>Loading…</p>;

  const pts = points(study.done, attempts);
  const lv = levelFor(pts);
  const bl = badges(study.done, attempts);
  const earned = bl.filter((b) => b.earned).length;

  const levelBlock = (
    <>
      <div className="card" style={{ marginBottom: 12 }}>
        <p className="small muted" style={{ margin: 0 }}>Level {lv.index + 1} of {LEVELS.length}</p>
        <h2 style={{ margin: "2px 0 4px" }}>{lv.level.name}</h2>
        <p className="muted small">{lv.level.note}</p>
        <div className="bar"><i style={{ width: `${lv.pct}%` }} /></div>
        <p className="small muted" style={{ margin: "8px 0 0" }}>
          {lv.next ? `${lv.toNext} points to ${lv.next.name}. ` : ""}
          {pts} points total. Reading a page is 10 points, a practice answer is worth four times its score.
        </p>
      </div>
    </>
  );
  const badgeBlock = (
    <section style={{ marginTop: 24 }}>
      <h2>Badges</h2>
      <p className="muted small">{earned} of {bl.length} earned</p>
      <div className="grid">
        {bl.map((b) => (
          <div key={b.id} className="card" style={{ opacity: b.earned ? 1 : 0.55, padding: 14 }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <b>{b.name}</b>
              <span className="pill" style={b.earned ? { background: "var(--good)", color: "#fff" } : undefined}>{b.earned ? "Earned" : "Locked"}</span>
            </div>
            <p className="small muted" style={{ margin: "6px 0 0" }}>{b.how}</p>
          </div>
        ))}
      </div>
    </section>
  );

  if (!attempts.length) {
    return (
      <>
        <section className="hero" style={{ paddingBottom: 8 }}>
          <h1>Your progress</h1>
          <p className="lead">No answers yet. Your scores, streak, and weakest area will show up here after your first practice.</p>
        </section>
        {levelBlock}
        <div className="row" style={{ marginTop: 12 }}>
          <a className="btn" href="/study">Start studying</a>
          <a className="btn ghost" href="/interview">Practice a question</a>
        </div>
        {badgeBlock}
      </>
    );
  }

  const avg = (arr: number[]) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);

  const perCriterion = CRITERIA.map((c) => ({
    ...c,
    avg: avg(attempts.map((a) => a.scores[c.key] ?? 1)),
  }));
  const weakest = [...perCriterion].sort((a, b) => a.avg - b.avg)[0];

  const types = Array.from(new Set(attempts.map((a) => a.type))) as QType[];
  const perType = types.map((t) => ({
    t,
    avg: avg(attempts.filter((a) => a.type === t).map((a) => a.total)),
    n: attempts.filter((a) => a.type === t).length,
  }));

  // average of first 5 vs most recent 5 answers
  const chrono = [...attempts].reverse();
  const first5 = chrono.slice(0, 5).map((a) => a.total);
  const last5 = chrono.length >= 10 ? chrono.slice(-5).map((a) => a.total) : [];

  return (
    <>
      <section className="hero" style={{ paddingBottom: 8 }}>
        <h1>Your progress</h1>
      </section>

      {levelBlock}

      <div className="stats">
        <div className="stat"><b>{attempts.length}</b><span className="muted small">Answers</span></div>
        <div className="stat"><b>{streak(attempts)}</b><span className="muted small">Day streak</span></div>
        <div className="stat"><b>{xp(attempts)}</b><span className="muted small">XP</span></div>
        <div className="stat"><b>{avg(attempts.map((a) => a.total)).toFixed(1)}</b><span className="muted small">Avg score / 25</span></div>
      </div>

      {last5.length > 0 && (
        <div className="card" style={{ marginBottom: 12 }}>
          <h3>Improvement</h3>
          <p style={{ margin: 0 }}>
            First 5 answers averaged {avg(first5).toFixed(1)}. Latest 5 average {avg(last5).toFixed(1)}
            {" "}({avg(last5) - avg(first5) >= 0 ? "+" : ""}{(avg(last5) - avg(first5)).toFixed(1)}).
          </p>
        </div>
      )}

      <div className="card">
        <h2>Skill map</h2>
        {perCriterion.map((c) => (
          <div className="crit" key={c.key}>
            <div className="crit-top"><span>{c.label}</span><span>{c.avg.toFixed(1)} / 5</span></div>
            <div className="bar"><i style={{ width: `${(c.avg / 5) * 100}%` }} /></div>
          </div>
        ))}
        <p className="small muted" style={{ margin: "10px 0 0" }}>
          Focus next on <b>{weakest.label}</b>: {weakest.help.toLowerCase()}.
        </p>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <h3>By question type</h3>
        <ul className="clean" style={{ margin: 0 }}>
          {perType.map((p) => (
            <li key={p.t}>{TYPE_LABEL[p.t]}: {p.avg.toFixed(1)} / 25 across {p.n} answer{p.n === 1 ? "" : "s"}</li>
          ))}
        </ul>
      </div>

      {badgeBlock}

      <section style={{ marginTop: 24 }}>
        <h2>History</h2>
        <div className="card">
          {attempts.slice(0, 20).map((a) => (
            <div className="attempt" key={a.id}>
              <div className="row" style={{ justifyContent: "space-between" }}>
                <b>{a.total} / 25</b>
                <span className="small muted">{new Date(a.at).toLocaleDateString()}</span>
              </div>
              <p className="small" style={{ margin: "4px 0 0" }}>{a.prompt}</p>
            </div>
          ))}
        </div>
        <div className="row" style={{ marginTop: 16 }}>
          <a className="btn" href="/interview">Practice again</a>
          <button
            className="btn ghost"
            onClick={() => {
              if (confirm("Delete all saved answers on this device?")) clear();
            }}
          >
            Reset progress
          </button>
        </div>
        {user ? (
          <p className="small muted">Synced to your account ({user.email}).</p>
        ) : cloud ? (
          <p className="small muted">Saved in this browser only. <a href="/account" style={{ color: "var(--accent)", fontWeight: 600 }}>Sign in</a> to keep it across devices.</p>
        ) : (
          <p className="small muted">Progress is saved in this browser.</p>
        )}
      </section>
    </>
  );
}
