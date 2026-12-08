import { PROCESS } from "@/lib/guides";
import MarkRead from "../mark-read";

export const metadata = { title: "How PM interviews work" };

export default function Process() {
  return (
    <>
      <p className="small"><a href="/study" className="muted">Back to Study</a></p>
      <h1>{PROCESS.title}</h1>
      <p className="lead muted">{PROCESS.intro}</p>

      <h2>The stages</h2>
      <div className="grid">
        {PROCESS.stages.map((s) => (
          <div className="card" key={s.name}>
            <h3>{s.name}</h3>
            <span className="pill">{s.length}</span>
            <p className="small muted" style={{ marginTop: 8 }}>{s.what}</p>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: 28 }}>Round types</h2>
      <div className="grid">
        {PROCESS.rounds.map((r) => (
          <div className="card" key={r.type}>
            <h3>{r.type}</h3>
            <p className="small">{r.signal}</p>
            <p className="small muted">{r.share}</p>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: 28 }}>What interviewers score</h2>
      <ul>{PROCESS.whatInterviewersScore.map((x) => <li key={x}>{x}</li>)}</ul>

      <h2>Habits that help</h2>
      <ul>{PROCESS.tips.map((x) => <li key={x}>{x}</li>)}</ul>

      <h2>A 4 week plan</h2>
      <div className="grid">
        {PROCESS.plan.map((p) => (
          <div className="card" key={p.week}><b>{p.week}</b><p className="small muted" style={{ margin: 0 }}>{p.focus}</p></div>
        ))}
      </div>

      <div className="row" style={{ marginTop: 24 }}>
        <MarkRead id="process" />
        <a className="btn ghost" href="/study/frameworks">Next: Frameworks</a>
      </div>
    </>
  );
}
