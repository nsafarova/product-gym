"use client";

import { useMemo, useState } from "react";
import { GLOSSARY, PILLAR_LABEL, type Pillar } from "@/lib/glossary";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function Glossary() {
  const [q, setQ] = useState("");
  const [letter, setLetter] = useState("");
  const [pillar, setPillar] = useState<Pillar | "">("");

  const terms = useMemo(() => [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term)), []);
  const have = useMemo(() => new Set(terms.map((t) => t.term[0].toUpperCase())), [terms]);

  const shown = terms.filter((t) => {
    const s = q.trim().toLowerCase();
    if (s && !(t.term.toLowerCase().includes(s) || t.def.toLowerCase().includes(s))) return false;
    if (letter && t.term[0].toUpperCase() !== letter) return false;
    if (pillar && t.pillar !== pillar) return false;
    return true;
  });

  const jump = (term: string) => {
    setQ(term);
    setLetter("");
    setPillar("");
  };

  return (
    <>
      <label htmlFor="gq" className="small muted">Search terms</label>
      <input
        id="gq"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Try retention, RICE, moat…"
        style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid var(--line)", font: "inherit", marginBottom: 10 }}
      />
      <div className="row" style={{ gap: 4, marginBottom: 10 }} aria-label="Filter by letter">
        <button className="pill" onClick={() => setLetter("")} style={{ border: 0, cursor: "pointer", ...(letter === "" ? { background: "var(--accent)", color: "#fff" } : {}) }}>All</button>
        {LETTERS.map((l) => (
          <button
            key={l}
            className="pill"
            disabled={!have.has(l)}
            onClick={() => setLetter(letter === l ? "" : l)}
            style={{ border: 0, cursor: have.has(l) ? "pointer" : "not-allowed", opacity: have.has(l) ? 1 : 0.35, ...(letter === l ? { background: "var(--accent)", color: "#fff" } : {}) }}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="row" style={{ gap: 6, marginBottom: 14 }}>
        <select value={pillar} onChange={(e) => setPillar(e.target.value as Pillar | "")} aria-label="Filter by pillar" style={{ padding: 8, borderRadius: 10, border: "1px solid var(--line)", font: "inherit" }}>
          <option value="">All pillars</option>
          {(Object.keys(PILLAR_LABEL) as Pillar[]).map((p) => (
            <option key={p} value={p}>{PILLAR_LABEL[p]}</option>
          ))}
        </select>
        <span className="small muted">{shown.length} of {terms.length} terms</span>
      </div>

      {shown.length === 0 && <p className="muted">No terms match. Try a shorter search.</p>}
      {shown.map((t) => (
        <div className="card" key={t.term} style={{ marginBottom: 10 }}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <h3 style={{ margin: 0 }}>{t.term}</h3>
            <span className="pill">{PILLAR_LABEL[t.pillar]}</span>
          </div>
          <p className="small" style={{ margin: "6px 0 0" }}>{t.def}</p>
          {t.also && (
            <p className="small muted" style={{ margin: "6px 0 0" }}>
              See also:{" "}
              {t.also.map((a, i) => (
                <span key={a}>
                  <a href="#" onClick={(e) => { e.preventDefault(); jump(a); }} style={{ textDecoration: "underline" }}>{a}</a>
                  {i < t.also!.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
          )}
        </div>
      ))}
    </>
  );
}
