import { CRITERIA } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="pill">Free · no sign up</span>
        <h1 style={{ marginTop: 12 }}>Practice PM interviews. Get scored, not just chatted at.</h1>
        <p className="lead">
          Answer real product manager questions and get a score on five criteria, specific tips, and a stronger sample answer.
          Ten minutes a day is enough to see your weak spots shrink.
        </p>
        <div className="row">
          <a className="btn" href="/interview">Start a mock interview</a>
          <a className="btn ghost" href="/learn">See the roadmap</a>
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
