"use client";
import { useEffect, useRef, useState } from "react";
import { LEVELS, levelFor } from "@/lib/badges";

const SEEN = "product-gym.level.v1";
const MESSAGES = [
  "",
  "You know how PM interviews work. Now start answering questions.",
  "You are reading and answering on a regular basis. Keep the habit going.",
  "Your answers are getting sharper. Try a full mock.",
  "You have done the work. Go show it.",
];
const COLORS = ["#324376", "#586BA4", "#F5DD90", "#F68E5F", "#F76C5E"];

function current() {
  let done: string[] = [];
  let pts = 0;
  try {
    done = JSON.parse(localStorage.getItem("product-gym.study.v1") || "[]");
    const att = JSON.parse(localStorage.getItem("pmpq.attempts.v1") || "[]") as { total: number }[];
    pts = done.length * 10 + att.reduce((s, a) => s + Math.round(a.total * 4), 0);
  } catch {}
  return levelFor(pts).index;
}

export default function LevelUp() {
  const [level, setLevel] = useState<number | null>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const check = () => {
      const now = current();
      const raw = localStorage.getItem(SEEN);
      const seen = raw === null ? now : Number(raw);
      if (now > seen) setLevel(now);
      if (raw === null || now !== seen) localStorage.setItem(SEEN, String(now));
    };
    check();
    window.addEventListener("pg-progress", check);
    return () => window.removeEventListener("pg-progress", check);
  }, []);

  useEffect(() => {
    if (level === null) return;
    btn.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setLevel(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [level]);

  if (level === null) return null;
  const l = LEVELS[level];
  return (
    <div className="lu-overlay" onClick={() => setLevel(null)}>
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 44 }).map((_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              background: COLORS[i % COLORS.length],
              animationDelay: `${(i % 11) * 0.12}s`,
              animationDuration: `${2.4 + (i % 5) * 0.4}s`,
              transform: `rotate(${i * 29}deg)`,
            }}
          />
        ))}
      </div>
      <div className="lu-card" role="dialog" aria-modal="true" aria-labelledby="lu-title" onClick={(e) => e.stopPropagation()}>
        <div className="lu-badge" aria-hidden="true">{level + 1}</div>
        <p className="small muted" style={{ margin: "10px 0 2px", fontWeight: 600 }}>Level {level + 1} reached</p>
        <h2 id="lu-title" style={{ fontSize: "1.5rem" }}>{l.name}</h2>
        <p className="muted">{MESSAGES[level]}</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <a className="btn ghost" href="/progress" onClick={() => setLevel(null)}>See my progress</a>
          <button ref={btn} className="btn" onClick={() => setLevel(null)}>Keep going</button>
        </div>
      </div>
    </div>
  );
}
