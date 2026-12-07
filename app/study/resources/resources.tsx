"use client";

import { RESOURCE_GROUPS, RESOURCES_CHECKED } from "@/lib/resources";
import { useStudy } from "@/lib/study";

export default function Resources() {
  const { done, toggle, ready } = useStudy();
  const total = RESOURCE_GROUPS.reduce((n, g) => n + g.items.length, 0);
  const count = RESOURCE_GROUPS.reduce((n, g) => n + g.items.filter((i) => done.includes("res:" + i.id)).length, 0);
  return (
    <>
      <p className="small muted">{count} of {total} done. Links checked {RESOURCES_CHECKED}.</p>
      <div className="row" style={{ gap: 6, marginBottom: 16 }}>
        {RESOURCE_GROUPS.map((g) => (
          <a key={g.key} href={`#${g.key}`} className="pill">{g.title.split(" ")[0]}</a>
        ))}
      </div>
      {RESOURCE_GROUPS.map((g) => (
        <section key={g.key} id={g.key} style={{ marginBottom: 28, scrollMarginTop: 70 }}>
          <h2>{g.title}</h2>
          {g.items.map((r) => {
            const on = done.includes("res:" + r.id);
            return (
              <div className="card" key={r.id} style={{ marginBottom: 10 }}>
                <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 700, textDecoration: "underline" }}>{r.title}</a>
                    {r.by && <div className="small muted">{r.by}</div>}
                    <p className="small" style={{ margin: "6px 0 0" }}>{r.note}</p>
                  </div>
                  <label className="small" style={{ whiteSpace: "nowrap" }}>
                    <input type="checkbox" checked={on} disabled={!ready} onChange={() => toggle("res:" + r.id)} /> {g.verb}
                  </label>
                </div>
              </div>
            );
          })}
        </section>
      ))}
    </>
  );
}
