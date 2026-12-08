"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/study", label: "Study" },
  { href: "/interview", label: "Practice" },
  { href: "/mock", label: "Mock" },
  { href: "/stories", label: "Stories" },
  { href: "/progress", label: "Progress" },
];

export default function Nav() {
  const path = usePathname();
  const [signedIn, setSignedIn] = useState(false);
  const [initial, setInitial] = useState("");
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => { setSignedIn(Boolean(data.session)); setInitial((data.session?.user.email ?? "")[0]?.toUpperCase() ?? ""); });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => { setSignedIn(Boolean(s)); setInitial((s?.user.email ?? "")[0]?.toUpperCase() ?? ""); });
    return () => sub.subscription.unsubscribe();
  }, []);
  return (
    <>
    <nav className="nav" aria-label="Main">
      {LINKS.map((l) => {
        const on = l.href === "/" ? path === "/" : path.startsWith(l.href);
        return (
          <a key={l.href} href={l.href} className={on ? "on" : ""} aria-current={on ? "page" : undefined}>
            {l.label}
          </a>
        );
      })}
    </nav>
    {supabase && (signedIn ? (
      <a href="/account" className="avatar" aria-label="Your account">{initial || "·"}</a>
    ) : (
      <a href="/account" className="auth-btn">Sign in</a>
    ))}
    </>
  );
}
