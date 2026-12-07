import { Suspense } from "react";
import Interview from "./interview";

export default function Page() {
  return (
    <Suspense fallback={<p className="muted">Loading…</p>}>
      <Interview />
    </Suspense>
  );
}
