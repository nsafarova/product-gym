import { CHEATSHEET } from "@/lib/guides";
import MarkRead from "../mark-read";

export const metadata = { title: "Cheat sheet" };

export default function Cheat() {
  return (
    <>
      <p className="small"><a href="/study" className="muted">Back to Study</a></p>
      <h1>Cheat sheet</h1>
      <p className="lead muted">One page to review before an interview.</p>
      <div className="grid">
        {CHEATSHEET.map((c) => (
          <div className="card" key={c.type}>
            <h3>{c.type}</h3>
            <p className="small"><b>Spine:</b> {c.spine}</p>
            <p className="small muted">Opener: {c.opener}</p>
          </div>
        ))}
      </div>
      <div className="row" style={{ marginTop: 20 }}>
        <MarkRead id="cheatsheet" />
        <a className="btn ghost" href="/mock">Start a mock</a>
      </div>
    </>
  );
}
