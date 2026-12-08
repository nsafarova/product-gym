import type { Attempt } from "./store";
import { streak, xp } from "./store";
import { FRAMEWORKS } from "./frameworks";
import { GUIDES } from "./guides";
import { TYPE_LABEL, type QType } from "./content";

export const LEVELS = [
  { name: "Getting started", at: 0, note: "Read a page or answer a question to begin." },
  { name: "Learning", at: 100, note: "You know the basics of how PM interviews work." },
  { name: "Practicing", at: 300, note: "You are reading and answering regularly." },
  { name: "Sharpening", at: 600, note: "Your answers are getting more structured." },
  { name: "Interview ready", at: 1000, note: "You have covered the material and practiced a lot." },
];

export const STUDY_POINTS = 10;

export function points(done: string[], attempts: Attempt[]) {
  return done.length * STUDY_POINTS + xp(attempts);
}

export function levelFor(pts: number) {
  let i = 0;
  LEVELS.forEach((l, idx) => {
    if (pts >= l.at) i = idx;
  });
  const next = LEVELS[i + 1];
  return {
    index: i,
    level: LEVELS[i],
    next,
    pct: next ? Math.round(((pts - LEVELS[i].at) / (next.at - LEVELS[i].at)) * 100) : 100,
    toNext: next ? next.at - pts : 0,
  };
}

export type Badge = { id: string; name: string; how: string; earned: boolean };

const GOOD = 20; // out of 25

export function badges(done: string[], attempts: Attempt[]): Badge[] {
  const has = (id: string) => done.includes(id);
  const list: Badge[] = [
    { id: "first-read", name: "First read", how: "Mark any study page as read.", earned: done.length > 0 },
    { id: "frameworks", name: "Frameworks done", how: "Read every framework.", earned: FRAMEWORKS.every((f) => has("fw:" + f.slug)) },
    { id: "guides", name: "Guides done", how: "Read every answer guide.", earned: GUIDES.every((g) => has("guide:" + g.slug)) },
    { id: "cheatsheet", name: "Cheat sheet read", how: "Read the one page review.", earned: has("cheatsheet") },
    { id: "first-answer", name: "First answer", how: "Submit one practice answer.", earned: attempts.length >= 1 },
    { id: "ten", name: "Ten answers", how: "Submit ten answers.", earned: attempts.length >= 10 },
    { id: "good", name: "Score 20 or more", how: "Get 20 out of 25 on any answer.", earned: attempts.some((a) => a.total >= GOOD) },
    { id: "streak", name: "7 day streak", how: "Answer on 7 days in a row.", earned: streak(attempts) >= 7 },
    {
      id: "every-type",
      name: "Every type tried",
      how: "Answer at least one question of each type.",
      earned: GUIDES.every((g) => attempts.some((a) => a.type === g.type)),
    },
  ];
  GUIDES.forEach((g) => {
    const label = TYPE_LABEL[g.type as QType];
    list.push({
      id: "type-" + g.type,
      name: `${label} ready`,
      how: `Read the ${label.toLowerCase()} guide and score 20 or more on a ${label.toLowerCase()} answer.`,
      earned: has("guide:" + g.slug) && attempts.some((a) => a.type === g.type && a.total >= GOOD),
    });
  });
  return list;
}
