"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { useStudy } from "@/lib/study";
import { useAttempts } from "@/lib/store";
import { levelFor, points } from "@/lib/badges";

export default function Account() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);
  const study = useStudy();
  const { attempts } = useAttempts();

  useEffect(() => {
    if (!supabase) {
      setLoaded(true);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoaded(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  async function sendLink() {
    if (!supabase) return;
    setError("");
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/progress` },
    });
    setBusy(false);
    if (error) setError(error.message);
    else setSent(true);
  }

  async function google() {
    if (!supabase) return;
    setError("");
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/progress` } });
    if (error) setError(error.message);
  }

  async function signOut() {
    await supabase?.auth.signOut();
    setSent(false);
  }

  if (!loaded) return <p className="muted" style={{ paddingTop: 40 }}>Loading…</p>;

  const lv = levelFor(points(study.done, attempts));

  return (
    <div style={{ maxWidth: 460, margin: "0 auto", paddingTop: 28 }}>
      {!supabase && (
        <div className="card">
          <h1 style={{ fontSize: "1.5rem" }}>Guest mode</h1>
          <p className="muted" style={{ margin: 0 }}>Accounts are not set up on this site yet. Your progress is saved in this browser.</p>
        </div>
      )}

      {supabase && user && (
        <div className="card" style={{ textAlign: "center", padding: 24 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: "var(--accent)", color: "#fff", display: "grid", placeItems: "center", fontSize: "1.4rem", fontWeight: 700, margin: "0 auto 10px" }}>
            {(user.email ?? "?")[0].toUpperCase()}
          </div>
          <b>{user.email}</b>
          <p className="small muted" style={{ margin: "4px 0 16px" }}>Progress is saved to your account on every device.</p>
          <div className="row" style={{ justifyContent: "center", gap: 10, marginBottom: 16 }}>
            <span className="pill">Level: {lv.level.name}</span>
            <span className="pill">{attempts.length} answers</span>
            <span className="pill">{study.done.length} pages read</span>
          </div>
          <div className="row" style={{ justifyContent: "center" }}>
            <a className="btn" href="/progress">View progress</a>
            <button className="btn ghost" onClick={signOut}>Sign out</button>
          </div>
        </div>
      )}

      {supabase && !user && (
        <div className="card" style={{ padding: 24 }}>
          {sent ? (
            <>
              <h1 style={{ fontSize: "1.5rem" }}>Check your inbox</h1>
              <p style={{ marginBottom: 8 }}>We sent a sign in link to <b>{email}</b>. Tap it and you're in.</p>
              <p className="small muted">Nothing there? Look in spam, or <button onClick={() => setSent(false)} style={{ all: "unset", cursor: "pointer", color: "var(--link)", fontWeight: 600 }}>use a different email</button>.</p>
            </>
          ) : (
            <>
              <h1 style={{ fontSize: "1.5rem" }}>Save your progress</h1>
              <p className="muted">Sign in to keep your answers, reading, and badges on every device. No password, just a link in your email. New here? The same link creates your account. What you did as a guest moves over.</p>
              {process.env.NEXT_PUBLIC_GOOGLE_AUTH === "1" && (
                <>
                  <button className="btn ghost" style={{ width: "100%" }} onClick={google}>Continue with Google</button>
                  <p className="small muted" style={{ textAlign: "center", margin: "12px 0" }}>or use email</p>
                </>
              )}
              <input
                id="email"
                type="email"
                aria-label="Email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && email.includes("@") && sendLink()}
                placeholder="you@example.com"
                style={{ width: "100%", padding: 12, margin: "0 0 12px", font: "inherit", background: "var(--card)", color: "var(--ink)", border: "1.5px solid var(--line)", borderRadius: 12 }}
              />
              {error && <p className="err" role="alert">{error}</p>}
              <button className="btn" style={{ width: "100%" }} onClick={sendLink} disabled={busy || !email.includes("@")}>
                {busy ? "Sending…" : "Email me a link"}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
