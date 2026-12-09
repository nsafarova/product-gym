"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Rec = any;

function getCtor(): (new () => Rec) | null {
  if (typeof window === "undefined") return null;
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

// Browser speech to text. onFinal receives each finished phrase. Tracks seconds spent listening.
export function useSpeech(onFinal: (text: string) => void) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState("");
  const rec = useRef<Rec | null>(null);
  const want = useRef(false);
  const startedAt = useRef<number | null>(null);
  const cb = useRef(onFinal);
  cb.current = onFinal;

  useEffect(() => setSupported(Boolean(getCtor())), []);

  const tally = () => {
    if (startedAt.current) {
      const add = (Date.now() - startedAt.current) / 1000;
      setSeconds((s) => s + add);
      startedAt.current = null;
    }
  };

  const start = useCallback(() => {
    const Ctor = getCtor();
    if (!Ctor) return;
    setError("");
    const r = new Ctor();
    r.continuous = true;
    r.interimResults = true;
    r.lang = "en-US";
    r.onresult = (e: any) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) cb.current(t.trim());
        else live += t;
      }
      setInterim(live);
    };
    r.onerror = (e: any) => {
      if (e?.error === "not-allowed" || e?.error === "service-not-allowed") {
        want.current = false;
        setError("Microphone access was blocked. Allow the microphone for this site and try again.");
      } else if (e?.error === "no-speech") {
        /* keep going */
      } else if (e?.error) {
        setError("Voice input stopped. Tap the mic to continue.");
      }
    };
    r.onend = () => {
      // browsers stop after silence; restart while the user still wants to talk
      if (want.current) {
        try {
          r.start();
          return;
        } catch {
          /* fall through */
        }
      }
      tally();
      setListening(false);
      setInterim("");
    };
    rec.current = r;
    want.current = true;
    startedAt.current = Date.now();
    try {
      r.start();
      setListening(true);
    } catch {
      setError("Could not start the microphone.");
    }
  }, []);

  const stop = useCallback(() => {
    want.current = false;
    rec.current?.stop();
  }, []);

  const reset = useCallback(() => {
    want.current = false;
    rec.current?.abort?.();
    startedAt.current = null;
    setSeconds(0);
    setInterim("");
    setListening(false);
  }, []);

  useEffect(() => () => { want.current = false; rec.current?.abort?.(); }, []);

  return { supported, listening, interim, seconds, error, start, stop, reset };
}
