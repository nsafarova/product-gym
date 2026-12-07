import { CRITERIA } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="pill">Free · no sign up</span>
        <h1 style={{ marginTop: 12 }}>Learn it, practice it, then mock it.</h1>
        <p className="lead">
          Study the process, frameworks, and answer guides. Then answer real product manager questions in single drills or full mock interviews and get a score on five criteria, specific tips, and a stronger sample answer.
          Ten minutes a day is enough to see your weak spots shrink.
        </p>
        <div className="row">
          <a className="btn" href="/study">Start studying</a>
          <a className="btn ghost" href="/interview">Practice a question</a>
          <a className="btn ghost" href="/mock">Run a mock</a>
        </div>
      </section>

      <section style={{ marginTop: 28 }}>
        <h2>How you are scored</h2>
        <div className="grid">
          {CRITERIA.map((c) => (
            <div className="card" key={c.key}>
              <h3>{c.label}</h3>
              <p className="muted small" style={{ margin: 0 }}>{c.help}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 28 }}>
        <h2>How it works</h2>
        <div className="grid">
          <div className="card"><h3>1. Learn</h3><p className="muted small" style={{ margin: 0 }}>Three short levels cover the basics, product sense, and metrics.</p></div>
          <div className="card"><h3>2. Practice</h3><p className="muted small" style={{ margin: 0 }}>Answer a question against a timer, in your own words.</p></div>
          <div className="card"><h3>3. Improve</h3><p className="muted small" style={{ margin: 0 }}>See your weakest criterion and get a question aimed at it.</p></div>
        </div>
      </section>
    </>
  );
}
