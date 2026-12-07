"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CRITERIA, QUESTIONS, TYPE_LABEL, getQuestion, type Question } from "@/lib/content";
import { useAttempts, type Attempt } from "@/lib/store";

const SECONDS = 180;

type Result = Omit<Attempt, "id" | "questionId" | "prompt" | "type" | "answer" | "at">;

function pickNext(done: Set<string>, avoidId?: string): Question {
  const fresh = QUESTIONS.filter((q) => !done.has(q.id) && q.id !== avoidId);
  const pool = fresh.length ? fresh : QUESTIONS.filter((q) => q.id !== avoidId);
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function Interview() {
  const params = useSearchParams();
  const { attempts, add, ready } = useAttempts();
  const [q, setQ] = useState<Question | null>(null);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [left, setLeft] = useState(SECONDS);
  const timerOn = useRef(false);

  const done = useMemo(() => new Set(attempts.map((a) => a.questionId)), [attempts]);

  // choose the first question once stored attempts are loaded
  useEffect(() => {
    if (!ready || q) return;
    const wanted = params.get("q");
    const fromUrl = wanted ? getQuestion(wanted) : undefined;
    setQ(fromUrl ?? pickNext(done));
  }, [ready, q, params, done]);

  useEffect(() => {
    if (!q || result) return;
    timerOn.current = true;
    const t = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => {
      timerOn.current = false;
      clearInterval(t);
    };
  }, [q, result]);

  const mmss = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;

  async function submit() {
    if (!q) return;
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ questionId: q.id, answer }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Something went wrong. Please try again.");
      const r: Result = { scores: data.scores, total: data.total, tips: data.tips, sample: data.sample, mode: data.mode };
      add({
        id: crypto.randomUUID(),
        questionId: q.id,
        prompt: q.prompt,
        type: q.type,
        answer,
        at: new Date().toISOString(),
        ...r,
      });
      setResult(r);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function next() {
    const nq = pickNext(new Set([...done, ...(q ? [q.id] : [])]), q?.id);
    setQ(nq);
    setAnswer("");
    setResult(null);
    setError("");
    setLeft(SECONDS);
  }

  if (!q) return <p className="muted" style={{ paddingTop: 40 }}>Loading your question…</p>;

  return (
    <section style={{ paddingTop: 32 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <span className="pill">{TYPE_LABEL[q.type]} · Level {q.level}</span>
        {!result && (
          <span className="timer" aria-live="off" style={{ color: left === 0 ? "var(--bad)" : undefined }}>
            {mmss}
          </span>
        )}
      </div>

      <h1 style={{ fontSize: "1.6rem", marginTop: 14 }}>{q.prompt}</h1>

      {!result && (
        <>
          <p className="muted small">Hint: {q.hint}</p>
          <label htmlFor="ans" className="small muted">Your answer</label>
          <textarea
            id="ans"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer as you would say it in an interview…"
          />
          {error && <p className="err" role="alert">{error}</p>}
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" onClick={submit} disabled={loading || answer.trim().length < 20}>
              {loading ? "Scoring…" : "Submit for scoring"}
            </button>
            <button className="btn ghost" onClick={next} disabled={loading}>Skip question</button>
            <span className="small muted">{answer.trim().split(/\s+/).filter(Boolean).length} words</span>
          </div>
        </>
      )}

      {result && (
        <div style={{ marginTop: 20 }}>
          {result.mode === "demo" && (
            <div className="banner">
              Demo scoring is on: scores come from simple checks, not an AI coach. Add an <code>ANTHROPIC_API_KEY</code> to enable real feedback.
            </div>
          )}
          <div className="card">
            <h2>Score: {result.total} / 25</h2>
            {CRITERIA.map((c) => {
              const s = result.scores[c.key] ?? 1;
              return (
                <div className="crit" key={c.key}>
                  <div className="crit-top"><span>{c.label}</span><span>{s} / 5</span></div>
                  <div className="bar" role="progressbar" aria-valuenow={s} aria-valuemin={0} aria-valuemax={5} aria-label={c.label}>
                    <i style={{ width: `${(s / 5) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card" style={{ marginTop: 12 }}>
            <h3>What to improve</h3>
            <ul className="clean">
              {result.tips.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>

          <div className="card" style={{ marginTop: 12 }}>
            <h3>A stronger answer</h3>
            <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{result.sample}</p>
          </div>

          <div className="row" style={{ marginTop: 16 }}>
            <button className="btn" onClick={next}>Next question</button>
            <a className="btn ghost" href="/progress">View progress</a>
          </div>
        </div>
      )}
    </section>
  );
}
