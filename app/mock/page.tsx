import { Suspense } from "react";
import Mock from "./mock";

export const metadata = { title: "Mock interview · Product Gym" };

export default function MockPage() {
  return (
    <Suspense fallback={<p className="muted" style={{ paddingTop: 40 }}>Loading…</p>}>
      <Mock />
    </Suspense>
  );
}
