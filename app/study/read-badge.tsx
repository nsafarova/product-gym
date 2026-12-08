"use client";
import { useStudy } from "@/lib/study";

export default function ReadBadge({ id, compact }: { id: string; compact?: boolean }) {
  const { done } = useStudy();
  if (!done.includes(id)) return null;
  return (
    <span className="pill done-pill" aria-label="Read" style={compact ? { padding: "0 6px", marginRight: 4 } : undefined}>
      ✓{compact ? "" : " Read"}
    </span>
  );
}
