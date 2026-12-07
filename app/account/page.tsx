"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export default function Account() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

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

  async function signOut() {
    await supabase?.auth.signOut();
    setSent(false);
  }

  if (!loaded) return <p className="muted" style={{ paddingTop: 40 }}>Loading…</p>;

  return (
    <section className="hero">
      <h1>Account</h1>

      {!supabase && (
        <p className="lead">Accounts are not configured on this site yet. You can keep practicing as a guest.</p>
      )}

      {supabase && user && (
        <div className="card" style={{ maxWidth: 480 }}>
          <p style={{ marginTop: 0 }}>Signed in as <b>{user.email}</b></p>
          <p className="muted small">Your answers sync to your account, so your progress follows you across devices.</p>
          <div className="row">
            <a className="btn" href="/progress">View progress</a>
            <button className="btn ghost" onClick={signOut}>Sign out</button>
          </div>
        </div>
      )}

      {supabase && !user && (
        <div className="card" style={{ maxWidth: 480 }}>
          <p className="lead" style={{ fontSize: "1rem", marginTop: 0 }}>
            Sign in to save your progress across devices. Answers you already gave as a guest move into your account.
          </p>
          {sent ? (
            <p style={{ margin: 0 }}>Check your email for a sign in link. You can close this tab.</p>
          ) : (
            <>
              <label htmlFor="email" className="small muted">Email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{ width: "100%", padding: 12, margin: "6px 0 12px", font: "inherit", border: "1.5px solid var(--line)", borderRadius: 12 }}
              />
              {error && <p className="err" role="alert">{error}</p>}
              <button className="btn" onClick={sendLink} disabled={busy || !email.includes("@")}>
                {busy ? "Sending…" : "Email me a sign in link"}
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
