"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QUIZZES, type QuizId, type QuizQ } from "./quizConfigs";
import type { Difficulty } from "./types";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const btn = "px-4 py-2.5 rounded-xl text-[14px] font-bold transition-colors";
const LEVELS: { id: "all" | Difficulty; label: string }[] = [
  { id: "all", label: "Mixed" }, { id: "easy", label: "Beginner" }, { id: "medium", label: "Intermediate" }, { id: "hard", label: "Advanced" },
];

type Item = QuizQ & { order: number[] };
function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function QuizEngine({ quiz }: { quiz: QuizId }) {
  const cfg = QUIZZES[quiz];
  const [bank, setBank] = useState<QuizQ[] | null>(null);
  const [phase, setPhase] = useState<"setup" | "quiz" | "result">("setup");
  const [cats, setCats] = useState<string[]>(cfg.categories);
  const [level, setLevel] = useState<"all" | Difficulty>("all");
  const [preset, setPreset] = useState("");
  const [count, setCount] = useState(20);
  const [minutes, setMinutes] = useState(20);
  const [mode, setMode] = useState<"practice" | "exam">("practice");
  const [items, setItems] = useState<Item[]>([]);
  const [ans, setAns] = useState<(number | null)[]>([]);
  const [flag, setFlag] = useState<boolean[]>([]);
  const [cur, setCur] = useState(0);
  const [left, setLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [taken, setTaken] = useState(0);
  const [filter, setFilter] = useState<"all" | "correct" | "incorrect" | "skipped">("all");
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => { cfg.load().then(setBank).catch(() => setBank([])); }, [cfg]);

  const pool = useMemo(() => (bank ?? []).filter((q) => cats.includes(q.category) && (level === "all" || q.difficulty === level)), [bank, cats, level]);
  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    (bank ?? []).forEach((q) => { if (level === "all" || q.difficulty === level) m[q.category] = (m[q.category] || 0) + 1; });
    return m;
  }, [bank, level]);

  const finish = useCallback(() => {
    setTaken(Math.round((Date.now() - startedAt) / 1000));
    setPhase("result");
    setFilter("all");
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [startedAt]);

  useEffect(() => {
    if (phase !== "quiz" || minutes <= 0) return;
    const id = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(id);
  }, [phase, minutes]);
  useEffect(() => { if (phase === "quiz" && minutes > 0 && left <= 0) finish(); }, [left, phase, minutes, finish]);

  const start = () => {
    const n = Math.min(count, pool.length);
    retry(shuffle(pool).slice(0, n));
  };
  const retry = (qs: QuizQ[]) => {
    const picked = shuffle(qs).map((q) => ({ ...q, order: shuffle([0, 1, 2, 3]) }));
    const n = picked.length;
    setItems(picked);
    setAns(Array(n).fill(null));
    setFlag(Array(n).fill(false));
    setCur(0);
    setLeft(minutes * 60);
    setStartedAt(Date.now());
    setPhase("quiz");
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!bank) return <div className={`${card} p-8 max-w-4xl mx-auto text-center text-zinc-500`} aria-busy="true">Loading {cfg.name} questions…</div>;
  if (!bank.length) return <div className={`${card} p-8 max-w-4xl mx-auto text-center text-red-600`} role="alert">Could not load questions. Please refresh the page.</div>;

  /* ---------- Setup ---------- */
  if (phase === "setup") {
    const toggle = (c: string) => setCats(cats.includes(c) ? cats.filter((x) => x !== c) : [...cats, c]);
    return (
      <div ref={topRef} className={`${card} overflow-hidden max-w-4xl mx-auto scroll-mt-28`}>
        <div className={`bg-gradient-to-r ${cfg.accent} p-5 sm:p-7 text-white flex items-center gap-4`}>
          <span className="material-symbols-outlined text-[40px]" aria-hidden="true">{cfg.icon}</span>
          <div>
            <div className="text-[13px] font-bold uppercase tracking-wider opacity-90">{bank.length} questions in the bank</div>
            <div className="text-xl sm:text-2xl font-bold">Build your {cfg.name} quiz</div>
          </div>
        </div>
        <div className="p-5 sm:p-7 space-y-6">
          {cfg.presets && (
            <fieldset>
              <legend className="text-[15px] font-bold text-zinc-900 dark:text-white mb-2">{cfg.presetLabel ?? "Preparing for"}</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {cfg.presets.map((p) => (
                  <button key={p.label} type="button" aria-pressed={preset === p.label} onClick={() => { setPreset(p.label); setLevel(p.level); }}
                    className={`${btn} border text-left ${preset === p.label ? "bg-brand-orange/10 border-brand-orange text-brand-orange" : "border-zinc-300 dark:border-white/15"}`}>
                    {p.label}<span className="block text-[11px] font-medium opacity-80">{p.desc}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[15px] font-bold text-zinc-900 dark:text-white">Topics</h2>
              <div className="flex gap-3 text-[13px] font-bold">
                <button type="button" onClick={() => setCats(cfg.categories)} className="text-brand-orange">All</button>
                <button type="button" onClick={() => setCats([])} className="text-zinc-500">None</button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {cfg.categories.map((c) => (
                <button key={c} type="button" aria-pressed={cats.includes(c)} onClick={() => toggle(c)}
                  className={`px-3 py-2 rounded-xl text-[13px] font-semibold border ${cats.includes(c) ? "bg-brand-orange/10 border-brand-orange text-brand-orange" : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400"}`}>
                  {c} <span className="opacity-70">({counts[c] || 0})</span>
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <fieldset>
              <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Level</legend>
              <div className="grid grid-cols-2 gap-2">
                {LEVELS.map((l) => (
                  <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(l.id)} className={`${btn} border ${level === l.id ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900" : "border-zinc-300 dark:border-white/15"}`}>{l.label}</button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Mode</legend>
              <div className="grid grid-cols-2 gap-2">
                {([["practice", "Practice", "See the answer after each question"], ["exam", "Exam", "Results only at the end"]] as const).map(([id, l, d]) => (
                  <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} title={d} className={`${btn} border text-left ${mode === id ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900" : "border-zinc-300 dark:border-white/15"}`}>
                    {l}<span className="block text-[11px] font-medium opacity-70">{d}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Number of questions: {Math.min(count, pool.length)}
              <input type="range" min={5} max={Math.max(5, Math.min(100, pool.length))} step={5} value={Math.min(count, Math.max(5, pool.length))} onChange={(e) => setCount(Number(e.target.value))} className="w-full mt-2 accent-[#2563EB]" />
            </label>
            <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Timer
              <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2.5 text-[15px]">
                {[0, 10, 15, 20, 30, 45, 60].map((m) => <option key={m} value={m}>{m ? `${m} minutes` : "No timer"}</option>)}
              </select>
            </label>
          </div>
          {pool.length === 0 && <p role="alert" className="text-[13px] font-semibold text-red-600">No questions match. Select at least one topic or choose another level.</p>}
          <button type="button" onClick={start} disabled={pool.length === 0} className={`${btn} w-full sm:w-auto px-8 py-3 bg-brand-orange text-white disabled:opacity-50`}>Start quiz</button>
        </div>
      </div>
    );
  }

  /* ---------- Result ---------- */
  if (phase === "result") {
    const verdict = (i: number) => (ans[i] === null ? "skipped" : ans[i] === items[i].answer ? "correct" : "incorrect");
    const c = items.filter((_, i) => verdict(i) === "correct").length;
    const w = items.filter((_, i) => verdict(i) === "incorrect").length;
    const pct = items.length ? Math.round((c / items.length) * 100) : 0;
    const byCat = [...new Set(items.map((x) => x.category))].map((cat) => {
      const ids = items.map((x, i) => (x.category === cat ? i : -1)).filter((i) => i >= 0);
      return { cat, n: ids.length, c: ids.filter((i) => verdict(i) === "correct").length };
    }).sort((a, b) => a.c / a.n - b.c / b.n);
    const msg = pct >= 80 ? "Excellent – exam ready!" : pct >= 60 ? "Good work – polish the weak topics." : pct >= 40 ? "Fair – revise and retry." : "Keep practising – review the explanations below.";
    const shown = items.map((it, i) => ({ it, i })).filter(({ i }) => filter === "all" || verdict(i) === filter);
    return (
      <div ref={topRef} className="max-w-4xl mx-auto space-y-6 scroll-mt-28">
        <div className={`${card} overflow-hidden`}>
          <div className={`bg-gradient-to-r ${cfg.accent} p-6 sm:p-8 text-white text-center`}>
            <div className="text-5xl sm:text-6xl font-bold">{pct}%</div>
            <div className="mt-1 text-[15px] font-semibold">{c} of {items.length} correct · {msg}</div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-5">
            {[["Correct", c], ["Incorrect", w], ["Skipped", items.length - c - w], ["Time", mmss(taken)]].map(([k, v]) => (
              <div key={k as string} className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3 text-center">
                <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">{k}</div>
                <div className="text-xl font-bold text-zinc-900 dark:text-white">{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className={`${card} p-5 sm:p-7`}>
          <h2 className="text-[17px] font-bold text-zinc-900 dark:text-white mb-4">Topic performance (weakest first)</h2>
          <div className="space-y-3">
            {byCat.map((b) => (
              <div key={b.cat}>
                <div className="flex justify-between text-[14px]"><span className="font-semibold">{b.cat}</span><span className="text-zinc-500">{b.c}/{b.n}</span></div>
                <div className="mt-1 h-2 rounded-full bg-zinc-100 dark:bg-white/10 overflow-hidden"><div className={`h-full bg-gradient-to-r ${cfg.accent}`} style={{ width: `${(b.c / b.n) * 100}%` }} /></div>
              </div>
            ))}
          </div>
          {cfg.recommend && (() => {
            const weak = byCat.filter((b) => b.c / b.n < 0.7);
            return (
              <div className="mt-6 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-4">
                <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white">What to study next</h3>
                {weak.length === 0
                  ? <p className="mt-1 text-[14px] text-zinc-600 dark:text-zinc-400">You scored 70% or more in every topic you attempted. Try a harder level or the timed mode next.</p>
                  : <ul className="mt-2 space-y-2 text-[14px] text-zinc-700 dark:text-zinc-300">{weak.map((b) => <li key={b.cat}><b>{b.cat}</b> ({b.c}/{b.n}): {cfg.recommend![b.cat] ?? "Review the explanations for this topic and retry the questions you missed."}</li>)}</ul>}
              </div>
            );
          })()}
        </div>
        <div className={`${card} p-5 sm:p-7`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-[17px] font-bold text-zinc-900 dark:text-white">Question review</h2>
            <div className="flex flex-wrap gap-2">
              {(["all", "correct", "incorrect", "skipped"] as const).map((f) => (
                <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-full text-[13px] font-bold capitalize border ${filter === f ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900" : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400"}`}>{f}</button>
              ))}
            </div>
          </div>
          <ol className="space-y-4">
            {shown.map(({ it, i }) => (
              <li key={it.id} className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4">
                <div className="text-[12px] font-bold text-zinc-500">Q{i + 1} · {it.category} · {LEVELS.find((l) => l.id === it.difficulty)?.label}</div>
                <p className="mt-1 text-[15px] font-semibold text-zinc-900 dark:text-white">{it.q}</p>
                <p className="mt-2 text-[14px]">Your answer: <b className={verdict(i) === "correct" ? "text-emerald-600" : "text-red-600"}>{ans[i] === null ? "Skipped" : it.options[ans[i]!]}</b></p>
                {verdict(i) !== "correct" && <p className="text-[14px]">Correct answer: <b className="text-emerald-600">{it.options[it.answer]}</b></p>}
                <p className="mt-1.5 text-[13px] text-zinc-600 dark:text-zinc-400">{it.explanation}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={start} className={`${btn} bg-brand-orange text-white`}>Retake with new questions</button>
            {c < items.length && <button type="button" onClick={() => retry(items.filter((_, i) => verdict(i) !== "correct"))} className={`${btn} border border-brand-orange text-brand-orange`}>Retry the {items.length - c} I missed</button>}
            <button type="button" onClick={() => setPhase("setup")} className={`${btn} border border-zinc-300 dark:border-white/15`}>Change settings</button>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Quiz ---------- */
  const it = items[cur];
  const a = ans[cur];
  const revealed = mode === "practice" && a !== null;
  const done = ans.filter((x) => x !== null).length;
  return (
    <div ref={topRef} className="max-w-3xl mx-auto scroll-mt-28">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 h-2 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={done} aria-valuemin={0} aria-valuemax={items.length} aria-label="Questions answered">
          <div className={`h-full bg-gradient-to-r ${cfg.accent} transition-all`} style={{ width: `${(done / items.length) * 100}%` }} />
        </div>
        <span className="text-[13px] font-bold text-zinc-600 dark:text-zinc-400">{done}/{items.length}</span>
        {minutes > 0 && <span role="timer" className={`font-mono font-bold text-[15px] px-2.5 py-1 rounded-lg ${left <= 60 ? "bg-red-500/10 text-red-600" : "bg-zinc-100 dark:bg-white/10"}`}>{mmss(Math.max(0, left))}</span>}
      </div>
      <div className={`${card} p-5 sm:p-8`}>
        <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold">
          <span className="text-zinc-500">Question {cur + 1}</span>
          <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/10">{it.category}</span>
          <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/10">{LEVELS.find((l) => l.id === it.difficulty)?.label}</span>
          <button type="button" onClick={() => setFlag((f) => f.map((x, j) => (j === cur ? !x : x)))} aria-pressed={flag[cur]} className={`ml-auto flex items-center gap-1 ${flag[cur] ? "text-violet-600" : "text-zinc-400"}`}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">flag</span>{flag[cur] ? "Marked" : "Mark for review"}
          </button>
        </div>
        <p className="mt-3 text-[17px] sm:text-[18px] font-semibold leading-relaxed text-zinc-900 dark:text-white">{it.q}</p>
        <div className="mt-5 grid gap-2.5" role="radiogroup" aria-label="Options">
          {it.order.map((o, di) => {
            const sel = a === o;
            const tone = revealed ? (o === it.answer ? "border-emerald-500 bg-emerald-500/10" : sel ? "border-red-500 bg-red-500/10" : "border-zinc-200 dark:border-white/10 opacity-70") : sel ? "border-brand-orange bg-brand-orange/10" : "border-zinc-200 dark:border-white/10 hover:border-brand-orange/40";
            return (
              <button key={o} type="button" role="radio" aria-checked={sel} disabled={revealed} onClick={() => setAns((x) => x.map((v, j) => (j === cur ? o : v)))}
                className={`flex items-center gap-3 text-left px-4 py-3.5 rounded-2xl border text-[15px] transition-colors ${tone}`}>
                <span className="shrink-0 w-7 h-7 rounded-full border border-current/30 flex items-center justify-center text-[12px] font-bold">{String.fromCharCode(65 + di)}</span>
                <span className="text-zinc-800 dark:text-zinc-200">{it.options[o]}</span>
                {revealed && o === it.answer && <span className="material-symbols-outlined ml-auto text-emerald-600" aria-label="Correct answer">check_circle</span>}
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className={`mt-4 rounded-2xl p-4 text-[14px] ${a === it.answer ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300" : "bg-red-500/10 text-red-800 dark:text-red-300"}`} aria-live="polite">
            <b>{a === it.answer ? "Correct!" : "Not quite."}</b> {it.explanation}
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={() => setCur(cur - 1)} disabled={cur === 0} className={`${btn} border border-zinc-300 dark:border-white/15 disabled:opacity-40`}>Previous</button>
          {cur < items.length - 1
            ? <button type="button" onClick={() => setCur(cur + 1)} className={`${btn} ml-auto bg-brand-orange text-white`}>{a === null ? "Skip" : "Next"}</button>
            : <button type="button" onClick={finish} className={`${btn} ml-auto bg-zinc-900 text-white dark:bg-white dark:text-zinc-900`}>Finish quiz</button>}
        </div>
        <div className="mt-5 flex flex-wrap gap-1.5" aria-label="Jump to question">
          {items.map((_, i) => (
            <button key={i} type="button" onClick={() => setCur(i)} aria-label={`Question ${i + 1}`} aria-current={i === cur}
              className={`w-7 h-7 rounded-md text-[11px] font-bold ${i === cur ? "ring-2 ring-brand-orange" : ""} ${flag[i] ? "bg-violet-500 text-white" : ans[i] !== null ? (mode === "practice" ? (ans[i] === items[i].answer ? "bg-emerald-500 text-white" : "bg-red-500 text-white") : "bg-zinc-800 text-white dark:bg-white dark:text-zinc-900") : "bg-zinc-100 dark:bg-white/10 text-zinc-500"}`}>{i + 1}</button>
          ))}
        </div>
        {cur < items.length - 1 && <button type="button" onClick={finish} className="mt-4 text-[13px] font-bold text-zinc-500 hover:text-brand-orange">End quiz now and see results</button>}
      </div>
    </div>
  );
}
