"use client";

import { useEffect, useRef, useState } from "react";
import type { FollowUp } from "@/lib/store";
import VoiceBox, { type VoiceHandle } from "../voice-box";
import { FollowUpItem } from "../review";

type Props = {
  questionId: string;
  answer: string;
  scores: Record<string, number>;
  onSave: (list: FollowUp[]) => void;
};

// The interviewer asks up to two follow ups about your answer; each reply gets quick feedback.
export default function FollowUps({ questionId, answer, scores, onSave }: Props) {
  const [qs, setQs] = useState<string[] | null>(null);
  const [done, setDone] = useState<FollowUp[]>([]);
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [skipped, setSkipped] = useState(false);
  const voice = useRef<VoiceHandle>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/followup", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "ask", questionId, answer, scores }),
    })
      .then((r) => r.json())
      .then((d) => alive && setQs(Array.isArray(d.followups) ? d.followups : []))
      .catch(() => alive && setQs([]));
    return () => {
      alive = false;
    };
  }, [questionId, answer, scores]);

  const i = done.length;
  const current = qs?.[i];

  async function send() {
    if (!current) return;
    voice.current?.stop();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/followup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "judge", questionId, answer, followup: current, reply }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d?.error || "Something went wrong.");
      const item: FollowUp = { q: current, reply: reply.trim(), verdict: d.verdict, feedback: d.feedback, better: d.better };
      const next = [...done, item];
      setDone(next);
      onSave(next);
      setReply("");
      voice.current?.reset();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  if (skipped) return null;

  return (
    <div className="card" style={{ marginTop: 12, borderColor: "var(--accent)" }}>
      <h3>The interviewer follows up</h3>
      {qs === null && <p className="small muted">Thinking of a follow up question…</p>}
      {done.map((f, k) => <FollowUpItem key={k} f={f} n={k + 1} />)}
      {current && (
        <>
          <p style={{ margin: "0 0 8px" }}><b>Follow up {i + 1}:</b> {current}</p>
          <VoiceBox
            ref={voice}
            id={`fu-${i}`}
            value={reply}
            onChange={setReply}
            label="Your reply"
            minHeight={100}
            placeholder="Answer directly in your first sentence, then give one reason."
          />
          {error && <p className="err" role="alert">{error}</p>}
          <div className="row" style={{ marginTop: 10 }}>
            <button className="btn" onClick={send} disabled={busy || reply.trim().length < 5}>
              {busy ? "Checking…" : "Reply"}
            </button>
            <button className="btn ghost" onClick={() => (i === 0 ? setSkipped(true) : setQs(qs!.slice(0, i)))} disabled={busy}>
              {i === 0 ? "Skip follow ups" : "Stop here"}
            </button>
          </div>
        </>
      )}
      {qs && qs.length > 0 && !current && <p className="small muted" style={{ margin: 0 }}>Follow ups done. Nice work staying in the room.</p>}
    </div>
  );
}
