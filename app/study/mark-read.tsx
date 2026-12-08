"use client";
import { useStudy } from "@/lib/study";

export default function MarkRead({ id }: { id: string }) {
  const { done, toggle, ready } = useStudy();
  const isDone = done.includes(id);
  return (
    <button className={isDone ? "btn done" : "btn"} aria-pressed={isDone} onClick={() => toggle(id)} disabled={!ready}>
      {isDone ? "✓ Marked as read · tap to undo" : "Mark as read"}
    </button>
  );
}
