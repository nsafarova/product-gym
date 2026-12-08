"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "./supabase";

export type Story = {
  id: string;
  title: string;
  project: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  learning: string;
  updatedAt: string;
};

export const FIELDS: { key: "situation" | "task" | "action" | "result" | "learning"; label: string; hint: string }[] = [
  { key: "situation", label: "Situation", hint: "Where and when was this, and what was going on? Two sentences." },
  { key: "task", label: "Task", hint: "What were you responsible for, and what was at stake?" },
  { key: "action", label: "Action", hint: "What did you do, step by step? Say I, not we." },
  { key: "result", label: "Result", hint: "What changed? Add a number if you can." },
  { key: "learning", label: "Learning", hint: "What would you do differently next time?" },
];

export const STARTERS = [
  { title: "Led without authority", note: "You moved people who did not report to you." },
  { title: "Disagreed with a teammate", note: "A real conflict and how you resolved it." },
  { title: "Failed or made a mistake", note: "What went wrong and what you changed." },
  { title: "Made a decision with data", note: "A number that changed your mind." },
  { title: "Handled ambiguity", note: "No clear answer, you still moved forward." },
  { title: "Learned from a user", note: "A conversation that changed what you built." },
  { title: "Shipped under pressure", note: "A tight deadline and a tradeoff you made." },
  { title: "Took initiative", note: "You saw a problem nobody owned and fixed it." },
];

export function isReady(s: Story) {
  return [s.situation, s.task, s.action, s.result].every((t) => t.trim().length >= 20);
}

export function spoken(s: Story) {
  const text = [s.situation, s.task, s.action, s.result].join(" ").trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  return { words, seconds: Math.round(words / 2.2) };
}

const KEY = "product-gym.stories.v1";

function read(): Story[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as Story[];
  } catch {
    return [];
  }
}
function write(list: Story[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
}

export function blank(title = "", project = ""): Story {
  return { id: crypto.randomUUID(), title, project, situation: "", task: "", action: "", result: "", learning: "", updatedAt: new Date().toISOString() };
}

export function useStories() {
  const [stories, setStories] = useState<Story[]>([]);
  const [ready, setReady] = useState(false);
  const [uid, setUid] = useState<string | null>(null);
  const [saved, setSaved] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const pushOne = useCallback(async (id: string, s: Story) => {
    if (!supabase) return;
    setSaved("saving");
    const { error } = await supabase.from("gym_stories").upsert({ user_id: id, id: s.id, data: s, updated_at: s.updatedAt }, { onConflict: "user_id,id" });
    setSaved(error ? "error" : "saved");
  }, []);

  useEffect(() => {
    setStories(read());
    setReady(true);
    if (!supabase) return;
    let alive = true;
    const sync = async (id: string | null) => {
      if (!alive) return;
      setUid(id);
      if (!id || !supabase) return;
      const { data } = await supabase.from("gym_stories").select("data").eq("user_id", id);
      const map = new Map<string, Story>();
      (data ?? []).forEach((r) => map.set((r.data as Story).id, r.data as Story));
      const local = read();
      const toPush: Story[] = [];
      local.forEach((l) => {
        const r = map.get(l.id);
        if (!r || r.updatedAt < l.updatedAt) {
          map.set(l.id, l);
          toPush.push(l);
        }
      });
      const merged = Array.from(map.values()).sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
      write(merged);
      if (alive) setStories(merged);
      for (const s of toPush) await pushOne(id, s);
    };
    supabase.auth.getSession().then(({ data }) => sync(data.session?.user.id ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => sync(s?.user.id ?? null));
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, [pushOne]);

  const save = useCallback(
    (s: Story) => {
      const next: Story = { ...s, updatedAt: new Date().toISOString() };
      const list = read();
      const i = list.findIndex((x) => x.id === next.id);
      if (i >= 0) list[i] = next;
      else list.unshift(next);
      write(list);
      setStories([...list]);
      if (uid) {
        setSaved("saving");
        clearTimeout(timers.current[next.id]);
        timers.current[next.id] = setTimeout(() => void pushOne(uid, next), 700);
      } else setSaved("saved");
    },
    [uid, pushOne]
  );

  const remove = useCallback(
    (id: string) => {
      const list = read().filter((x) => x.id !== id);
      write(list);
      setStories(list);
      if (supabase && uid) void supabase.from("gym_stories").delete().eq("user_id", uid).eq("id", id);
    },
    [uid]
  );

  return { stories, save, remove, ready, signedIn: Boolean(uid), saved };
}
