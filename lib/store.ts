"use client";

import { useEffect, useState, useCallback } from "react";

export type Attempt = {
  id: string;
  questionId: string;
  prompt: string;
  type: string;
  answer: string;
  scores: Record<string, number>;
  total: number;
  tips: string[];
  sample: string;
  mode: "ai" | "demo";
  at: string;
};

const KEY = "pmpq.attempts.v1";

function read(): Attempt[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Attempt[]) : [];
  } catch {
    return [];
  }
}

export function useAttempts() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAttempts(read());
    setReady(true);
  }, []);

  const add = useCallback((a: Attempt) => {
    const next = [a, ...read()];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
    setAttempts(next);
  }, []);

  const clear = useCallback(() => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    setAttempts([]);
  }, []);

  return { attempts, add, clear, ready };
}

export function dayKey(iso: string) {
  return iso.slice(0, 10);
}

export function streak(attempts: Attempt[]) {
  const days = new Set(attempts.map((a) => dayKey(a.at)));
  let count = 0;
  const d = new Date();
  // allow today to be empty without breaking the streak
  if (!days.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
  while (days.has(d.toISOString().slice(0, 10))) {
    count++;
    d.setDate(d.getDate() - 1);
  }
  return count;
}

export function xp(attempts: Attempt[]) {
  return attempts.reduce((sum, a) => sum + Math.round(a.total * 4), 0);
}
