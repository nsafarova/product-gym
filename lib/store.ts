"use client";

import { useEffect, useState, useCallback } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import type { Delivery } from "./delivery";

export type Review = {
  summary: string;
  reasons: Record<string, string>;
  strengths: string[];
  mistakes: { quote?: string; problem: string; fix: string }[];
  plan?: string;
  planCheck?: string;
  delivery?: Delivery;
  followups?: FollowUp[];
};

export type FollowUp = { q: string; reply: string; verdict: "strong" | "ok" | "weak"; feedback: string; better: string };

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
  note?: string;
  review?: Review;
};

const KEY = "pmpq.attempts.v1";

function readLocal(): Attempt[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Attempt[]) : [];
  } catch {
    return [];
  }
}

function writeLocal(list: Attempt[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
    window.dispatchEvent(new Event("pg-progress"));
  } catch {
    /* storage unavailable */
  }
}

type Row = {
  id: string;
  question_id: string;
  prompt: string;
  type: string;
  answer: string;
  scores: Record<string, number>;
  total: number;
  tips: string[];
  sample: string;
  mode: string;
  created_at: string;
  note?: string | null;
  review?: Review | null;
};

const toRow = (a: Attempt) => ({
  id: a.id,
  question_id: a.questionId,
  prompt: a.prompt,
  type: a.type,
  answer: a.answer,
  scores: a.scores,
  total: a.total,
  tips: a.tips,
  sample: a.sample,
  mode: a.mode,
  created_at: a.at,
  note: a.note ?? "",
  review: a.review ?? null,
});

const fromRow = (r: Row): Attempt => ({
  id: r.id,
  questionId: r.question_id,
  prompt: r.prompt,
  type: r.type,
  answer: r.answer,
  scores: r.scores,
  total: r.total,
  tips: r.tips ?? [],
  sample: r.sample ?? "",
  mode: r.mode === "ai" ? "ai" : "demo",
  at: r.created_at,
  note: r.note ?? "",
  review: r.review ?? undefined,
});

const byNewest = (a: Attempt, b: Attempt) => (a.at < b.at ? 1 : -1);

// Merge local guest attempts with the signed in account, then upload any that are missing remotely.
async function syncWithAccount(): Promise<Attempt[]> {
  const local = readLocal();
  if (!supabase) return local;
  const { data, error } = await supabase
    .from("gym_attempts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) return local;

  const remote = (data as Row[]).map(fromRow);
  const remoteIds = new Set(remote.map((a) => a.id));
  const missing = local.filter((a) => !remoteIds.has(a.id));
  if (missing.length) {
    await supabase.from("gym_attempts").upsert(missing.map(toRow), { onConflict: "id" });
  }
  const merged = [...remote, ...missing].sort(byNewest);
  writeLocal(merged);
  return merged;
}

export function useAttempts() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setAttempts(readLocal());
    setReady(true);
    if (!supabase) return;

    let alive = true;
    const handle = async (u: User | null) => {
      if (!alive) return;
      setUser(u);
      if (u) {
        const merged = await syncWithAccount();
        if (alive) setAttempts(merged);
      }
    };

    supabase.auth.getSession().then(({ data }) => handle(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      handle(session?.user ?? null);
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const add = useCallback(
    (a: Attempt) => {
      const next = [a, ...readLocal()];
      writeLocal(next);
      setAttempts(next);
      if (supabase && user) {
        void supabase.from("gym_attempts").upsert(toRow(a), { onConflict: "id" });
      }
    },
    [user]
  );

  const setNote = useCallback(
    (id: string, note: string) => {
      const list = readLocal().map((a) => (a.id === id ? { ...a, note } : a));
      writeLocal(list);
      setAttempts(list);
      if (supabase && user) void supabase.from("gym_attempts").update({ note }).eq("id", id).eq("user_id", user.id);
    },
    [user]
  );

  const setReview = useCallback(
    (id: string, review: Review) => {
      const list = readLocal().map((a) => (a.id === id ? { ...a, review } : a));
      writeLocal(list);
      setAttempts(list);
      if (supabase && user) void supabase.from("gym_attempts").update({ review }).eq("id", id).eq("user_id", user.id);
    },
    [user]
  );

  const clear = useCallback(() => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    setAttempts([]);
    if (supabase && user) {
      void supabase.from("gym_attempts").delete().eq("user_id", user.id);
    }
  }, [user]);

  return { attempts, add, setNote, setReview, clear, ready, user, cloud: Boolean(supabase) };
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
