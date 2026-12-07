"use client";
import { useStudy } from "@/lib/study";

export default function MarkRead({ id }: { id: string }) {
  const { done, toggle, ready } = useStudy();
  const isDone = done.includes(id);
  return (
    <button className={isDone ? "btn ghost" : "btn"} onClick={() => toggle(id)} disabled={!ready}>
      {isDone ? "Marked as read. Undo" : "Mark as read"}
    </button>
  );
}
