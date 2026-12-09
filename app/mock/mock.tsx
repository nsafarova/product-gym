"use client";

import { useEffect, useRef, useState } from "react";
import { CRITERIA, QUESTIONS, TYPE_LABEL, type QType, type Question } from "@/lib/content";
import { useAttempts, type Attempt } from "@/lib/store";
import { useStudy } from "@/lib/study";
import ReviewView from "../review";
import VoiceBox, { type VoiceHandle } from "../voice-box";
import { analyzeDelivery } from "@/lib/delivery";

type Format = { id: string; name: string; blurb: string; mix: QType[]; secs: number };

const FORMATS: Format[] = [
  { id: "quick", name: "Quick round", blurb: "3 questions, about 10 minutes. Product, metrics, behavioral.", mix: ["product", "metrics", "behavioral"], secs: 180 },
  { id: "loop", name: "Full loop", blurb: "5 questions, about 25 minutes. One of every type, like a real onsite.", mix: ["product", "metrics", "execution", "strategy", "behavioral"], secs: 300 },
  { id: "product", name: "Product sense block", blurb: "3 product questions back to back.", mix: ["product", "product", "product"], secs: 300 },
  { id: "analytical", name: "Analytical block", blurb: "3 metrics and execution questions.", mix: ["metrics", "execution", "metrics"], secs: 240 },
];

type Item = { q: Question; answer: string; result?: Pick<Attempt, "scores" | "total" | "tips" | "sample" | "mode" | "review"> };

function build(mix: QType[], seen: Set<string>): Question[] {
  const used = new Set<string>();
  return mix.map((t) => {
    const all = QUESTIONS.filter((q) => q.type === t && !used.has(q.id));
    const fresh = all.filter((q) => !seen.has(q.id));
    const pool = fresh.length ? fresh : all;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    used.add(pick.id);
    return pick;
  });
}

export default function Mock() {
  const { attempts, add } = useAttempts();
  const { done } = useStudy();
  const voice = useRef<VoiceHandle>(null);
  const [fmt, setFmt] = useState<Format | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState("");
  const [left, setLeft] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!fmt || finished) return;
    const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [fmt, finished, i]);

  function start(f: Format) {
    const qs = build(f.mix, new Set(attempts.map((a) => a.questionId)));
    setFmt(f);
    setItems(qs.map((q) => ({ q, answer: "" })));
    setI(0);
    setAnswer("");
    setLeft(f.secs);
    setFinished(false);
    setError("");
  }

  async function submit() {
    if (!fmt) return;
    const cur = items[i];
    voice.current?.stop();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ questionId: cur.q.id, answer }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Could not score this answer. Try again.");
      const spoken = voice.current?.seconds() ?? 0;
      const review = data.review ? { ...data.review, delivery: spoken >= 10 ? analyzeDelivery(answer, spoken) : undefined } : undefined;
      voice.current?.reset();
      const result = { scores: data.scores, total: data.total, tips: data.tips, sample: data.sample, mode: data.mode, review };
      add({
        id: crypto.randomUUID(),
        questionId: cur.q.id,
        prompt: cur.q.prompt,
        type: cur.q.type,
        answer,
        at: new Date().toISOString(),
        ...result,
      });
      const nextItems = items.map((x, idx) => (idx === i ? { ...x, answer, result } : x));
      setItems(nextItems);
      if (i + 1 >= items.length) {
        setFinished(true);
      } else {
        setI(i + 1);
        setAnswer("");
        setLeft(fmt.secs);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  // ---------- setup ----------
  if (!fmt) {
    const read = done.length;
    return (
      <>
        <section className="hero" style={{ paddingBottom: 8 }}>
          <h1>Mock interview</h1>
          <p className="lead">A timed session with several questions. You get no feedback until the end, like a real loop.</p>
        </section>
        {read < 3 && (
          <div className="banner">
            You have read {read} study pages. A mock works best after the <a href="/study" style={{ textDecoration: "underline" }}>process, a few frameworks, and the answer guides</a>. You can still start now.
          </div>
        )}
        <div className="grid">
          {FORMATS.map((f) => (
            <div key={f.id} className="card">
              <h2>{f.name}</h2>
              <p className="muted small">{f.blurb}</p>
              <p className="small muted">{Math.round(f.secs / 60)} min per question</p>
              <button className="btn" onClick={() => start(f)} aria-label={`Start ${f.name}`}>Start</button>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginTop: 14 }}>
          <h3>Tips for a good mock</h3>
          <ul className="clean">
            <li>Answer out loud first, then type what you said.</li>
            <li>State your structure in the first sentence.</li>
            <li>Finish with a recommendation, a tradeoff, and a metric.</li>
          </ul>
        </div>
      </>
    );
  }

  // ---------- summary ----------
  if (finished) {
    const scored = items.filter((x) => x.result);
    const avg = scored.reduce((n, x) => n + (x.result?.total ?? 0), 0) / Math.max(scored.length, 1);
    const crit = CRITERIA.map((c) => ({
      c,
      avg: scored.reduce((n, x) => n + (x.result?.scores[c.key] ?? 1), 0) / Math.max(scored.length, 1),
    })).sort((a, b) => a.avg - b.avg);
    const weakest = crit[0];
    const strongest = crit[crit.length - 1];
    const demo = scored.some((x) => x.result?.mode === "demo");
    const band = avg >= 20 ? "Strong. You are interview ready on these types." : avg >= 15 ? "Solid base. A few criteria need work." : "Early stage. Revisit the guides, then try again.";
    return (
      <section style={{ paddingTop: 32 }}>
        <span className="pill">{fmt.name} complete</span>
        <h1 style={{ marginTop: 10 }}>Average {avg.toFixed(1)} / 25</h1>
        <p className="lead muted">{band}</p>
        {demo && <div className="banner">Quick scoring is on: scores come from simple keyword checks, not an AI coach.</div>}

        <div className="grid">
          <div className="card"><b>Weakest area</b><p className="small" style={{ margin: "6px 0 0" }}>{weakest.c.label}: {weakest.avg.toFixed(1)} / 5. {weakest.c.help}</p></div>
          <div className="card"><b>Strongest area</b><p className="small" style={{ margin: "6px 0 0" }}>{strongest.c.label}: {strongest.avg.toFixed(1)} / 5.</p></div>
        </div>

        <h2 style={{ marginTop: 24 }}>Question by question</h2>
        {items.map((x, idx) => (
          <details key={x.q.id} className="card" style={{ marginBottom: 10 }}>
            <summary style={{ cursor: "pointer" }}>
              <b>{idx + 1}. {TYPE_LABEL[x.q.type]}</b> · {x.result?.total ?? 0} / 25
              <div className="small muted">{x.q.prompt}</div>
            </summary>
            {x.result && <ReviewView d={x.result} sampleTitle="A stronger answer" />}
          </details>
        ))}

        <div className="card" style={{ marginTop: 14 }}>
          <h3>Next steps</h3>
          <p className="small muted">
            Review the guide for your weakest type, then run another mock in a day or two.
          </p>
          <div className="row">
            <a className="btn" href="/study/guides/product-sense">Open answer guides</a>
            <button className="btn ghost" onClick={() => setFmt(null)}>New mock</button>
            <a className="btn ghost" href="/progress">View progress</a>
          </div>
        </div>
      </section>
    );
  }

  // ---------- running ----------
  const cur = items[i];
  const mmss = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  return (
    <section style={{ paddingTop: 32 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <span className="pill">Question {i + 1} of {items.length} · {TYPE_LABEL[cur.q.type]}</span>
        <span className="timer" style={{ color: left === 0 ? "var(--bad)" : undefined }}>{mmss}</span>
      </div>
      <div style={{ height: 6, background: "var(--accent-soft)", borderRadius: 999, margin: "12px 0" }}>
        <div style={{ width: `${(i / items.length) * 100}%`, height: 6, background: "var(--accent)", borderRadius: 999 }} />
      </div>
      <h1 style={{ fontSize: "1.6rem" }}>{cur.q.prompt}</h1>
      <VoiceBox
        ref={voice}
        id="mans"
        value={answer}
        onChange={setAnswer}
        label="Your answer"
        placeholder="Answer as you would in the room. State your structure first."
      />
      {error && <p className="err" role="alert">{error}</p>}
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn" onClick={submit} disabled={loading || answer.trim().length < 20}>
          {loading ? "Scoring…" : i + 1 >= items.length ? "Submit and finish" : "Submit and continue"}
        </button>
        <button className="btn ghost" onClick={() => setFmt(null)} disabled={loading}>End mock</button>
        <span className="small muted">{answer.trim().split(/\s+/).filter(Boolean).length} words</span>
      </div>
    </section>
  );
}
