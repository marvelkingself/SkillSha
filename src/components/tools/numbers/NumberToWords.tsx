"use client";

import { useState } from "react";
import { groupDigits, parseNumber, toRupees, toWords, MAX_INT_DIGITS } from "@/lib/tools/numberToWords";

type Mode = "words" | "indian" | "international" | "rupees" | "cheque";
const MODES: { id: Mode; label: string; icon: string }[] = [
  { id: "words", label: "Number to Words", icon: "translate" },
  { id: "indian", label: "Indian System", icon: "currency_rupee" },
  { id: "international", label: "International System", icon: "public" },
  { id: "rupees", label: "Amount in Rupees", icon: "payments" },
  { id: "cheque", label: "Cheque / Invoice", icon: "receipt_long" },
];
const EXAMPLES = ["1250000", "99999", "10000000", "45250.75", "-3021", "123456789012"];

export default function NumberToWords() {
  const [raw, setRaw] = useState("1250000");
  const [mode, setMode] = useState<Mode>("words");
  const [caseStyle, setCaseStyle] = useState<"title" | "upper" | "sentence">("title");
  const [copied, setCopied] = useState("");

  const p = parseNumber(raw);
  const style = (s: string) => (caseStyle === "upper" ? s.toUpperCase() : caseStyle === "sentence" ? s.charAt(0) + s.slice(1).toLowerCase() : s);

  const outputs: { label: string; text: string }[] = [];
  let error = "";
  if (raw.trim()) {
    if (!p.ok) error = p.error;
    else if (mode === "words") {
      const a = toWords(raw, "indian"), b = toWords(raw, "international");
      if (a.ok) outputs.push({ label: "Indian system", text: a.words });
      if (b.ok && b.ok && a.ok && b.words !== a.words) outputs.push({ label: "International system", text: b.words });
    } else if (mode === "indian" || mode === "international") {
      const r = toWords(raw, mode);
      if (r.ok) outputs.push({ label: mode === "indian" ? "Lakh / crore wording" : "Million / billion wording", text: r.words }); else error = r.error;
    } else {
      const r = toRupees(raw, { cheque: mode === "cheque" });
      if (r.ok) {
        outputs.push({ label: mode === "cheque" ? "Amount in words (cheque / invoice)" : "Indian Rupees", text: r.words });
        if (mode === "cheque") outputs.push({ label: "Figure box", text: `₹ ${groupDigits(r.rupees, "indian")}.${String(r.paise).padStart(2, "0")}/-` });
      } else error = r.error;
    }
  }

  const copy = async (t: string) => {
    try { await navigator.clipboard.writeText(t); setCopied(t); setTimeout(() => setCopied(""), 1500); } catch { /* clipboard blocked */ }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Conversion mode">
        {MODES.map((m) => (
          <button key={m.id} role="tab" type="button" aria-selected={mode === m.id} onClick={() => setMode(m.id)}
            className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[14px] font-bold border transition-colors ${mode === m.id ? "bg-brand-orange text-white border-brand-orange" : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-brand-orange/40"}`}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">{m.icon}</span>{m.label}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 p-5 sm:p-7">
          <label htmlFor="n2w" className="text-[13px] font-bold uppercase tracking-wider text-zinc-500">{mode === "rupees" || mode === "cheque" ? "Amount (₹)" : "Number"}</label>
          <div className="relative mt-2">
            <input id="n2w" inputMode="decimal" autoComplete="off" value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="e.g. 1250000"
              className="w-full rounded-2xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-4 py-4 pr-12 text-[24px] sm:text-[28px] font-mono font-bold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40" aria-invalid={!!error} aria-describedby="n2w-help" />
            {raw && <button type="button" onClick={() => setRaw("")} aria-label="Clear input" className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"><span className="material-symbols-outlined" aria-hidden="true">close</span></button>}
          </div>
          {p.ok && raw.trim() && (
            <div className="mt-3 grid grid-cols-2 gap-2 text-[13px]">
              <div className="rounded-xl bg-zinc-50 dark:bg-white/5 p-2.5"><div className="text-zinc-500 font-semibold">Indian grouping</div><div className="font-mono font-bold">{p.negative ? "−" : ""}{groupDigits(p.int, "indian")}{p.frac ? "." + p.frac : ""}</div></div>
              <div className="rounded-xl bg-zinc-50 dark:bg-white/5 p-2.5"><div className="text-zinc-500 font-semibold">International grouping</div><div className="font-mono font-bold">{p.negative ? "−" : ""}{groupDigits(p.int, "international")}{p.frac ? "." + p.frac : ""}</div></div>
            </div>
          )}
          <p id="n2w-help" className="mt-3 text-[12px] text-zinc-500">Commas and spaces are ignored. Up to {MAX_INT_DIGITS} digits before the decimal point (999 trillion), up to 10 decimals. Rupee modes round to the nearest paisa.</p>
          <div className="mt-4">
            <div className="text-[12px] font-bold text-zinc-500 mb-1.5">Examples</div>
            <div className="flex flex-wrap gap-2">
              {EXAMPLES.map((e) => <button key={e} type="button" onClick={() => setRaw(e)} className="px-3 py-1.5 rounded-lg text-[13px] font-mono border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">{e}</button>)}
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-800 dark:from-zinc-950 dark:to-zinc-900 text-white p-5 sm:p-7 min-h-[16rem]" aria-live="polite">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[13px] font-bold uppercase tracking-wider text-zinc-400">In words</span>
            <select aria-label="Letter case" value={caseStyle} onChange={(e) => setCaseStyle(e.target.value as typeof caseStyle)} className="bg-white/10 rounded-lg px-2 py-1 text-[12px] font-semibold">
              <option value="title">Title Case</option><option value="upper">UPPER CASE</option><option value="sentence">Sentence case</option>
            </select>
          </div>
          {error ? <p role="alert" className="mt-4 text-[15px] font-semibold text-red-300">{error}</p>
            : !outputs.length ? <p className="mt-4 text-zinc-400">Type a number to see it in words.</p>
            : <div className="mt-3 space-y-4">
                {outputs.map((o) => (
                  <div key={o.label} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-bold text-sky-300">{o.label}</span>
                      <button type="button" onClick={() => copy(style(o.text))} className="flex items-center gap-1 text-[12px] font-bold text-zinc-300 hover:text-white">
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">{copied === style(o.text) ? "check" : "content_copy"}</span>{copied === style(o.text) ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <p className="mt-1.5 text-[18px] sm:text-[20px] font-semibold leading-snug break-words">{style(o.text)}</p>
                  </div>
                ))}
              </div>}
        </div>
      </div>
    </div>
  );
}
