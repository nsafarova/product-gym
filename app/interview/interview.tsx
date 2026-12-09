"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { QUESTIONS, TYPE_LABEL, getQuestion, type Question } from "@/lib/content";
import { useAttempts, type Attempt, type FollowUp } from "@/lib/store";
import { analyzeDelivery } from "@/lib/delivery";
import ReviewView from "../review";
import VoiceBox, { type VoiceHandle } from "../voice-box";
import FollowUps from "./follow-ups";

const SECONDS = 180;
const PLAN_SECONDS = 90;

type Result = Omit<Attempt, "id" | "questionId" | "prompt" | "type" | "answer" | "at">;
type Stage = "plan" | "answer" | "result";

function pickNext(done: Set<string>, avoidId?: string): Question {
  const fresh = QUESTIONS.filter((q) => !done.has(q.id) && q.id !== avoidId);
  const pool = fresh.length ? fresh : QUESTIONS.filter((q) => q.id !== avoidId);
  return pool[Math.floor(Math.random() * pool.length)];
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function Interview() {
  const params = useSearchParams();
  const { attempts, add, setReview, ready } = useAttempts();
  const [q, setQ] = useState<Question | null>(null);
  const [stage, setStage] = useState<Stage>("plan");
  const [plan, setPlan] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [attemptId, setAttemptId] = useState("");
  const [left, setLeft] = useState(SECONDS);
  const [planLeft, setPlanLeft] = useState(PLAN_SECONDS);
  const voice = useRef<VoiceHandle>(null);
  const saved = useRef<Attempt | null>(null);

  const done = useMemo(() => new Set(attempts.map((a) => a.questionId)), [attempts]);

  useEffect(() => {
    if (!ready || q) return;
    const wanted = params.get("q");
    const fromUrl = wanted ? getQuestion(wanted) : undefined;
    setQ(fromUrl ?? pickNext(done));
  }, [ready, q, params, done]);

  // one ticking clock per stage
  useEffect(() => {
    if (!q || stage === "result") return;
    const t = setInterval(() => {
      if (stage === "plan") setPlanLeft((s) => (s > 0 ? s - 1 : 0));
      else setLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [q, stage]);

  async function submit() {
    if (!q) return;
    voice.current?.stop();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ questionId: q.id, answer, plan }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Something went wrong. Please try again.");
      const spoken = voice.current?.seconds() ?? 0;
      const review = {
        summary: "",
        reasons: {},
        strengths: [],
        mistakes: [],
        ...(data.review ?? {}),
        plan: plan.trim() || undefined,
        delivery: spoken >= 10 ? analyzeDelivery(answer, spoken) : undefined,
      };
      const r: Result = { scores: data.scores, total: data.total, tips: data.tips, sample: data.sample, mode: data.mode, review };
      const a: Attempt = { id: crypto.randomUUID(), questionId: q.id, prompt: q.prompt, type: q.type, answer, at: new Date().toISOString(), ...r };
      add(a);
      saved.current = a;
      setAttemptId(a.id);
      setResult(r);
      setStage("result");
      window.scrollTo({ top: 0 });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function saveFollowUps(list: FollowUp[]) {
    const a = saved.current;
    if (!a?.review) return;
    const review = { ...a.review, followups: list };
    saved.current = { ...a, review };
    setReview(attemptId, review);
  }

  function next() {
    const nq = pickNext(new Set([...done, ...(q ? [q.id] : [])]), q?.id);
    voice.current?.reset();
    setQ(nq);
    setStage("plan");
    setPlan("");
    setAnswer("");
    setResult(null);
    setError("");
    setLeft(SECONDS);
    setPlanLeft(PLAN_SECONDS);
    saved.current = null;
  }

  if (!q) return <p className="muted" style={{ paddingTop: 40 }}>Loading your question…</p>;

  const words = answer.trim().split(/\s+/).filter(Boolean).length;

  return (
    <section style={{ paddingTop: 32 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <span className="pill">{TYPE_LABEL[q.type]}</span>
        {stage === "plan" && <span className="timer small">Thinking time {clock(planLeft)}</span>}
        {stage === "answer" && (
          <span className="timer" style={{ color: left === 0 ? "var(--bad)" : undefined }}>{clock(left)}</span>
        )}
      </div>

      <h1 style={{ fontSize: "1.6rem", marginTop: 14 }}>{q.prompt}</h1>

      {stage === "plan" && (
        <>
          <div className="banner">
            Take a minute to plan, like saying &quot;Can I take a moment to think?&quot; in a real interview. Jot your structure, the user, two options, and a metric.
          </div>
          <label htmlFor="plan" className="small muted">Your plan (optional)</label>
          <textarea
            id="plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            style={{ minHeight: 120 }}
            placeholder={"1. Clarify the goal\n2. User: …\n3. Options: … vs …\n4. Metric: …"}
          />
          {planLeft === 0 && <p className="small" style={{ color: "var(--highlight)", margin: "6px 0 0" }}>Time is up. Start answering when you are ready.</p>}
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" onClick={() => setStage("answer")}>Start answering</button>
            <button className="btn ghost" onClick={next}>Skip question</button>
            <span className="small muted">Hint: {q.hint}</span>
          </div>
        </>
      )}

      {stage === "answer" && (
        <>
          {plan.trim() && (
            <details className="card" style={{ marginBottom: 12 }}>
              <summary style={{ cursor: "pointer" }} className="small"><b>Your plan</b> (tap to peek)</summary>
              <p className="small" style={{ whiteSpace: "pre-wrap", margin: "8px 0 0" }}>{plan}</p>
            </details>
          )}
          <VoiceBox
            ref={voice}
            id="ans"
            value={answer}
            onChange={setAnswer}
            label="Your answer"
            placeholder="Type, or tap Speak answer and say it out loud as you would in the interview…"
          />
          {error && <p className="err" role="alert">{error}</p>}
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn" onClick={submit} disabled={loading || answer.trim().length < 20}>
              {loading ? "Scoring…" : "Submit for scoring"}
            </button>
            <button className="btn ghost" onClick={next} disabled={loading}>Skip question</button>
            <span className="small muted">{answer.trim().length < 20 ? "Write or say a few sentences to submit" : `${words} words`}</span>
          </div>
        </>
      )}

      {stage === "result" && result && (
        <div style={{ marginTop: 20 }}>
          {result.mode === "demo" && (
            <div className="banner">Quick scoring is on: scores come from simple keyword checks, not an AI coach.</div>
          )}
          <div className="card"><h2 style={{ margin: 0 }}>Score: {result.total} / 25</h2></div>
          <FollowUps questionId={q.id} answer={answer} scores={result.scores} onSave={saveFollowUps} />
          <ReviewView d={result} hideFollowups />

          <div className="row" style={{ marginTop: 16 }}>
            <button className="btn" onClick={next}>Next question</button>
            <a className="btn ghost" href="/progress">View progress</a>
          </div>
        </div>
      )}
    </section>
  );
}
