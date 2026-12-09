export type Delivery = {
  seconds: number;
  words: number;
  wpm: number;
  fillers: { word: string; count: number }[];
  fillerTotal: number;
  structureFirst: boolean;
  notes: string[];
};

const FILLERS = ["um", "uh", "erm", "you know", "kind of", "sort of", "basically", "actually", "i mean"];
const STRUCTURE = ["first", "i would", "i'll", "i will", "three", "two", "framework", "start by", "approach", "structure", "my recommendation", "steps"];

function count(text: string, phrase: string) {
  const re = new RegExp(`(^|[^a-z'])${phrase.replace(/ /g, "\\s+")}(?=[^a-z']|$)`, "g");
  return (text.match(re) ?? []).length;
}

// Delivery stats for a spoken answer. Speech to text drops many "um"s, so filler counts are a floor.
export function analyzeDelivery(answer: string, seconds: number): Delivery {
  const text = answer.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean).length;
  const wpm = seconds > 0 ? Math.round(words / (seconds / 60)) : 0;
  const fillers = FILLERS.map((w) => ({ word: w, count: count(text, w) }));
  // "like" is only a filler when it is set off by pauses, not in "users like parents"
  fillers.push({ word: "like", count: (text.match(/,\s*like\s*,/g) ?? []).length });
  const used = fillers.filter((f) => f.count > 0);
  const fillerTotal = used.reduce((s, f) => s + f.count, 0);
  const opening = text.split(/\s+/).slice(0, 40).join(" ");
  const structureFirst = STRUCTURE.some((s) => opening.includes(s));

  const notes: string[] = [];
  if (wpm > 170) notes.push("You spoke fast. Slow down a little and pause between your main points.");
  else if (wpm > 0 && wpm < 110) notes.push("Your pace was slow. It is fine to pause and think, but try to keep each point moving.");
  else if (wpm) notes.push("Your pace was comfortable for an interview.");
  const per100 = words ? (fillerTotal / words) * 100 : 0;
  if (per100 > 4) notes.push("Many filler words. Replace them with a short silent pause, which sounds more confident.");
  else if (fillerTotal > 0) notes.push("A few filler words, which is normal. Keep an eye on your most common one.");
  if (!structureFirst) notes.push("You did not state a structure in your first sentences. Open with your plan so the interviewer can follow.");
  else notes.push("You signposted your structure early. Good.");
  if (seconds > 240) notes.push("The answer ran over 4 minutes. Aim for 2 to 3 minutes, then let the interviewer ask more.");
  return { seconds: Math.round(seconds), words, wpm, fillers: used, fillerTotal, structureFirst, notes };
}
