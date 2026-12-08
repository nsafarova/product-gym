import { Suspense } from "react";
import Interview from "./interview";

export const metadata = { title: "Practice" };

export default function Page() {
  return (
    <Suspense fallback={<p className="muted">Loading…</p>}>
      <Interview />
    </Suspense>
  );
}
