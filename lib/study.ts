"use client";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";

const KEY = "product-gym.study.v1";

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function write(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
    window.dispatchEvent(new Event("pg-progress"));
  } catch {}
}

async function push(userId: string, list: string[]) {
  if (!supabase) return;
  await supabase.from("gym_study").upsert({ user_id: userId, done: list, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
}

export function useStudy() {
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [uid, setUid] = useState<string | null>(null);

  useEffect(() => {
    setDone(read());
    setReady(true);
    if (!supabase) return;
    let alive = true;
    const sync = async (id: string | null) => {
      if (!alive) return;
      setUid(id);
      if (!id || !supabase) return;
      const { data } = await supabase.from("gym_study").select("done").eq("user_id", id).maybeSingle();
      const merged = Array.from(new Set([...(data?.done ?? []), ...read()]));
      write(merged);
      if (alive) setDone(merged);
      await push(id, merged);
    };
    supabase.auth.getSession().then(({ data }) => sync(data.session?.user.id ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => sync(s?.user.id ?? null));
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const toggle = useCallback(
    (id: string) => {
      const prev = read();
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      write(next);
      setDone(next);
      if (uid) void push(uid, next);
    },
    [uid]
  );
  return { done, toggle, ready };
}
