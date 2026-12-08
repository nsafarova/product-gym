import { FRAMEWORKS } from "@/lib/frameworks";
import { TYPE_LABEL } from "@/lib/content";
import ReadBadge from "../read-badge";

export const metadata = { title: "Frameworks" };

export default function Frameworks() {
  return (
    <>
      <p className="small"><a href="/study" className="muted">Back to Study</a></p>
      <h1>Frameworks</h1>
      <p className="lead muted">Use them as a spine, not a script. Say your structure in your own words.</p>
      <div className="grid">
        {FRAMEWORKS.map((f) => (
          <a key={f.slug} href={`/study/frameworks/${f.slug}`} className="card link">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}><h3>{f.name}</h3><ReadBadge id={"fw:" + f.slug} /></div>
            <p className="small muted">{f.tagline}</p>
            <div className="row" style={{ gap: 6 }}>
              {f.useFor.map((t) => <span key={t} className="pill">{TYPE_LABEL[t]}</span>)}
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
