"use client";
import { useState } from "react";
import { FIELDS, STARTERS, blank, isReady, spoken, useStories, type Story } from "@/lib/stories";

export default function Stories() {
  const { stories, save, remove, ready, signedIn, saved } = useStories();
  const [open, setOpen] = useState<string | null>(null);

  if (!ready) return <p className="muted">Loading…</p>;

  const create = (title = "") => {
    const s = blank(title);
    save(s);
    setOpen(s.id);
  };
  const readyCount = stories.filter(isReady).length;

  return (
    <>
      <div className="banner" style={{ marginTop: 0 }}>
        {signedIn ? "Saved to your account. Only you can see these." : <>Saved in this browser only. <a href="/account" style={{ textDecoration: "underline" }}>Sign in</a> to keep them on every device.</>}
      </div>

      <div className="row" style={{ justifyContent: "space-between", margin: "14px 0" }}>
        <span className="muted small">{stories.length} {stories.length === 1 ? "story" : "stories"} · {readyCount} ready</span>
        <button className="btn" onClick={() => create()}>New story</button>
      </div>

      {stories.map((s) => (
        <StoryCard key={s.id} s={s} open={open === s.id} onToggle={() => setOpen(open === s.id ? null : s.id)} save={save} remove={remove} saved={saved} />
      ))}

      <h2 style={{ marginTop: 28 }}>Start from a prompt</h2>
      <p className="muted small">Pick a theme and fill in the blanks. Aim for six to eight stories that cover most questions.</p>
      <div className="grid">
        {STARTERS.map((st) => (
          <button key={st.title} className="card link" onClick={() => create(st.title)} style={{ textAlign: "left", font: "inherit", color: "inherit", cursor: "pointer" }}>
            <b>{st.title}</b>
            <p className="small muted" style={{ margin: "4px 0 0" }}>{st.note}</p>
          </button>
        ))}
      </div>
    </>
  );
}

function StoryCard({ s, open, onToggle, save, remove, saved }: { s: Story; open: boolean; onToggle: () => void; save: (s: Story) => void; remove: (id: string) => void; saved: string }) {
  const ok = isReady(s);
  const sp = spoken(s);
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <button onClick={onToggle} aria-expanded={open} style={{ all: "unset", cursor: "pointer", display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <span>
          <b>{s.title || "Untitled story"}</b>
          {s.project && <span className="muted small"> · {s.project}</span>}
        </span>
        <span className={ok ? "pill done-pill" : "pill"}>{ok ? "✓ Ready" : "Draft"}</span>
      </button>
      {open && (
        <div style={{ marginTop: 14 }}>
          <label className="small muted" htmlFor={"t" + s.id}>Title</label>
          <input id={"t" + s.id} className="field" value={s.title} placeholder="Led without authority" onChange={(e) => save({ ...s, title: e.target.value })} />
          <label className="small muted" htmlFor={"p" + s.id}>Project or role</label>
          <input id={"p" + s.id} className="field" value={s.project} placeholder="Where this happened" onChange={(e) => save({ ...s, project: e.target.value })} />
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label className="small muted" htmlFor={f.key + s.id}>{f.label}</label>
              <textarea id={f.key + s.id} style={{ minHeight: 90 }} value={s[f.key]} placeholder={f.hint} onChange={(e) => save({ ...s, [f.key]: e.target.value })} />
            </div>
          ))}
          <p className="small muted" style={{ margin: "8px 0" }}>
            Spoken, situation to result is about {sp.words} words, roughly {sp.seconds} seconds. Aim for 90 to 120.
          </p>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <span className="small muted" aria-live="polite">{saved === "saving" ? "Saving…" : saved === "error" ? "Could not save to your account. Kept in this browser." : "✓ Saved"}</span>
            <button
              className="btn ghost"
              onClick={() => {
                if (confirm("Delete this story?")) remove(s.id);
              }}
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
