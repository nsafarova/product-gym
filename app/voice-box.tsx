"use client";

import { forwardRef, useImperativeHandle } from "react";
import { useSpeech } from "@/lib/speech";

export type VoiceHandle = { seconds: () => number; stop: () => void; reset: () => void };

type Props = {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  label?: string;
  minHeight?: number;
};

// A textarea with an optional mic button. Spoken words are appended as text you can still edit.
const VoiceBox = forwardRef<VoiceHandle, Props>(function VoiceBox({ id, value, onChange, placeholder, label, minHeight }, ref) {
  const sp = useSpeech((t) => onChange(value ? `${value.replace(/\s+$/, "")} ${t}` : t));
  useImperativeHandle(ref, () => ({ seconds: () => sp.seconds, stop: sp.stop, reset: sp.reset }), [sp.seconds, sp.stop, sp.reset]);

  return (
    <div>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
        {label && <label htmlFor={id} className="small muted">{label}</label>}
        {sp.supported && (
          <button
            type="button"
            className={sp.listening ? "btn mic on" : "btn ghost mic"}
            onClick={sp.listening ? sp.stop : sp.start}
            aria-pressed={sp.listening}
          >
            {sp.listening ? "■ Stop speaking" : "🎙 Speak answer"}
          </button>
        )}
      </div>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={minHeight ? { minHeight } : undefined}
      />
      {sp.listening && (
        <p className="small muted" aria-live="polite" style={{ margin: "4px 0 0" }}>
          <span className="rec-dot" /> Listening… {sp.interim}
        </p>
      )}
      {sp.error && <p className="err small" role="alert">{sp.error}</p>}
    </div>
  );
});

export default VoiceBox;
