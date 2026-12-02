"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ADCA_CATEGORIES, type Difficulty, type Question } from "./types";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2.5 text-[15px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-4 py-2.5 rounded-xl text-[14px] font-bold";

type TestQ = Question & { order: number[] }; // order[displayIndex] = originalIndex

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function AdcaTest() {
  const [bank, setBank] = useState<Question[] | null>(null);
  const [phase, setPhase] = useState<"setup" | "test" | "result">("setup");
  const [cats, setCats] = useState<string[]>([...ADCA_CATEGORIES]);
  const [diff, setDiff] = useState<"all" | Difficulty>("all");
  const [count, setCount] = useState(25);
  const [minutes, setMinutes] = useState(30);
  const [passPct, setPassPct] = useState(40);

  const [qs, setQs] = useState<TestQ[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]); // original option index
  const [marked, setMarked] = useState<boolean[]>([]);
  const [cur, setCur] = useState(0);
  const [left, setLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [taken, setTaken] = useState(0);
  const [filter, setFilter] = useState<"all" | "correct" | "incorrect" | "skipped">("all");
  const [confirm, setConfirm] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    import("./questions").then((m) => setBank(m.QUESTIONS));
  }, []);

  const pool = useMemo(() => (bank ?? []).filter((q) => cats.includes(q.category) && (diff === "all" || q.difficulty === diff)), [bank, cats, diff]);

  const submit = useCallback(() => {
    setTaken(Math.round((Date.now() - startedAt) / 1000));
    setPhase("result");
    setConfirm(false);
    setFilter("all");
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [startedAt]);

  useEffect(() => {
    if (phase !== "test") return;
    const id = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(id);
  }, [phase]);
  useEffect(() => { if (phase === "test" && left <= 0) submit(); }, [left, phase, submit]);

  const start = () => {
    const n = Math.min(count, pool.length);
    const picked = shuffle(pool).slice(0, n).map((q) => ({ ...q, order: shuffle([0, 1, 2, 3]) }));
    setQs(picked);
    setAnswers(Array(n).fill(null));
    setMarked(Array(n).fill(false));
    setCur(0);
    setLeft(minutes * 60);
    setStartedAt(Date.now());
    setPhase("test");
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!bank) return <div className={`${card} p-8 max-w-4xl mx-auto text-center text-zinc-500`} aria-busy="true">Loading question bank…</div>;

  /* ---------------- Setup ---------------- */
  if (phase === "setup") {
    const toggle = (c: string) => setCats(cats.includes(c) ? cats.filter((x) => x !== c) : [...cats, c]);
    return (
      <div ref={topRef} className={`${card} p-5 sm:p-8 max-w-4xl mx-auto scroll-mt-28`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-[16px] font-bold text-zinc-900 dark:text-white">Choose topics</h2>
          <div className="flex gap-2 text-[13px] font-bold">
            <button type="button" onClick={() => setCats([...ADCA_CATEGORIES])} className="text-brand-orange">Select all</button>
            <span className="text-zinc-300">|</span>
            <button type="button" onClick={() => setCats([])} className="text-zinc-500">Clear</button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {ADCA_CATEGORIES.map((c) => {
            const n = bank.filter((q) => q.category === c).length;
            return (
              <label key={c} className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer text-[14px] ${cats.includes(c) ? "border-brand-orange/50 bg-brand-orange/5" : "border-zinc-200 dark:border-white/10"}`}>
                <input type="checkbox" checked={cats.includes(c)} onChange={() => toggle(c)} className="accent-blue-600 w-4 h-4" />
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{c}</span>
                <span className="ml-auto text-[12px] text-zinc-500">{n}</span>
              </label>
            );
          })}
        </div>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Difficulty
            <select value={diff} onChange={(e) => setDiff(e.target.value as typeof diff)} className={`${input} mt-1.5`}>
              <option value="all">All levels</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
            </select>
          </label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Questions
            <select value={count} onChange={(e) => setCount(Number(e.target.value))} className={`${input} mt-1.5`}>
              {[10, 25, 50, 75, 100].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Time (minutes)
            <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className={`${input} mt-1.5`}>
              {[5, 10, 15, 20, 30, 45, 60, 90].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <label className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Pass mark %
            <select value={passPct} onChange={(e) => setPassPct(Number(e.target.value))} className={`${input} mt-1.5`}>
              {[33, 35, 40, 50, 60, 70].map((n) => <option key={n} value={n}>{n}%</option>)}
            </select>
          </label>
        </div>
        <p className="mt-4 text-[13.5px] text-zinc-600 dark:text-zinc-400">
          {pool.length === 0 ? <span className="text-red-600 font-semibold">No questions match – select at least one topic or change difficulty.</span>
            : <>Available: <b>{pool.length}</b> questions. Your test will have <b>{Math.min(count, pool.length)}</b> randomly chosen questions with shuffled options. Bank size: {bank.length}.</>}
        </p>
        <button type="button" disabled={pool.length === 0} onClick={start} className={`${btn} mt-5 w-full sm:w-auto bg-brand-orange text-white disabled:opacity-40`}>Start test →</button>
      </div>
    );
  }

  /* ---------------- Test ---------------- */
  if (phase === "test") {
    const q = qs[cur];
    const answered = answers.filter((a) => a !== null).length;
    return (
      <div ref={topRef} className="max-w-5xl mx-auto grid lg:grid-cols-[1fr_280px] gap-5 scroll-mt-28">
        <div className={`${card} p-5 sm:p-7`}>
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="text-[13px] font-bold text-zinc-500">Question {cur + 1} of {qs.length}</span>
            <span className={`font-mono text-[15px] font-bold px-3 py-1 rounded-lg ${left <= 60 ? "bg-red-500/10 text-red-600" : "bg-zinc-100 dark:bg-white/10 text-zinc-800 dark:text-white"}`} aria-live="off" aria-label="Time left">⏱ {mmss(Math.max(0, left))}</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-3 text-[11.5px] font-bold">
            <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-400">{q.category}</span>
            <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/10 text-zinc-600 dark:text-zinc-300 capitalize">{q.difficulty}</span>
          </div>
          <h3 className="text-[17px] sm:text-[18px] font-semibold text-zinc-900 dark:text-white leading-snug">{q.q}</h3>
          <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Options">
            {q.order.map((oi, di) => {
              const sel = answers[cur] === oi;
              return (
                <button key={oi} type="button" role="radio" aria-checked={sel} onClick={() => setAnswers(answers.map((a, i) => (i === cur ? oi : a)))}
                  className={`w-full text-left flex gap-3 p-3.5 rounded-xl border text-[15px] transition ${sel ? "border-brand-orange bg-brand-orange/10 text-zinc-900 dark:text-white" : "border-zinc-200 dark:border-white/10 hover:border-brand-orange/40 text-zinc-800 dark:text-zinc-200"}`}>
                  <span className={`shrink-0 w-6 h-6 rounded-full text-[12px] font-bold flex items-center justify-center ${sel ? "bg-brand-orange text-white" : "bg-zinc-100 dark:bg-white/10"}`}>{"ABCD"[di]}</span>
                  <span>{q.options[oi]}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" disabled={cur === 0} onClick={() => setCur(cur - 1)} className={`${btn} border border-zinc-300 dark:border-white/15 disabled:opacity-40`}>← Previous</button>
            <button type="button" onClick={() => setMarked(marked.map((m, i) => (i === cur ? !m : m)))} className={`${btn} border ${marked[cur] ? "border-purple-500 bg-purple-500/10 text-purple-700 dark:text-purple-300" : "border-zinc-300 dark:border-white/15"}`}>{marked[cur] ? "★ Marked" : "☆ Mark for review"}</button>
            {answers[cur] !== null && <button type="button" onClick={() => setAnswers(answers.map((a, i) => (i === cur ? null : a)))} className={`${btn} text-zinc-500`}>Clear</button>}
            <button type="button" disabled={cur === qs.length - 1} onClick={() => setCur(cur + 1)} className={`${btn} ml-auto bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 disabled:opacity-40`}>Next →</button>
          </div>
        </div>

        <aside className={`${card} p-5 h-fit lg:sticky lg:top-28`}>
          <div className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-3">Answered {answered}/{qs.length}</div>
          <div className="grid grid-cols-8 lg:grid-cols-5 gap-1.5" aria-label="Question navigation">
            {qs.map((_, i) => (
              <button key={i} type="button" onClick={() => setCur(i)} aria-label={`Go to question ${i + 1}`}
                className={`h-9 rounded-lg text-[12.5px] font-bold border ${i === cur ? "ring-2 ring-brand-orange" : ""} ${marked[i] ? "bg-purple-500 text-white border-purple-500" : answers[i] !== null ? "bg-emerald-500 text-white border-emerald-500" : "border-zinc-300 dark:border-white/15 text-zinc-700 dark:text-zinc-300"}`}>{i + 1}</button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-[11.5px] text-zinc-500">
            <span><i className="inline-block w-2.5 h-2.5 rounded bg-emerald-500 mr-1" />Answered</span>
            <span><i className="inline-block w-2.5 h-2.5 rounded bg-purple-500 mr-1" />Marked</span>
            <span><i className="inline-block w-2.5 h-2.5 rounded border border-zinc-400 mr-1" />Not answered</span>
          </div>
          {!confirm ? (
            <button type="button" onClick={() => setConfirm(true)} className={`${btn} mt-5 w-full bg-brand-orange text-white`}>Submit test</button>
          ) : (
            <div className="mt-5 p-3 rounded-xl border border-amber-500/40 bg-amber-500/10 text-[13px]">
              <p className="font-semibold text-zinc-800 dark:text-zinc-200">{qs.length - answered} unanswered{marked.some(Boolean) ? `, ${marked.filter(Boolean).length} marked` : ""}. Submit now?</p>
              <div className="mt-2 flex gap-2">
                <button type="button" onClick={submit} className={`${btn} flex-1 bg-brand-orange text-white`}>Yes, submit</button>
                <button type="button" onClick={() => setConfirm(false)} className={`${btn} flex-1 border border-zinc-300 dark:border-white/15`}>Back</button>
              </div>
            </div>
          )}
        </aside>
      </div>
    );
  }

  /* ---------------- Result ---------------- */
  const correct = qs.filter((q, i) => answers[i] === q.answer).length;
  const skipped = answers.filter((a) => a === null).length;
  const wrong = qs.length - correct - skipped;
  const pct = qs.length ? (correct / qs.length) * 100 : 0;
  const passed = pct >= passPct;
  const byCat = Object.entries(qs.reduce<Record<string, { c: number; t: number }>>((acc, q, i) => {
    acc[q.category] ??= { c: 0, t: 0 };
    acc[q.category].t++;
    if (answers[i] === q.answer) acc[q.category].c++;
    return acc;
  }, {}));
  const shown = qs.map((q, i) => ({ q, i })).filter(({ q, i }) =>
    filter === "all" ? true : filter === "correct" ? answers[i] === q.answer : filter === "skipped" ? answers[i] === null : answers[i] !== null && answers[i] !== q.answer);

  return (
    <div ref={topRef} className="max-w-4xl mx-auto space-y-5 scroll-mt-28">
      <div className={`${card} p-6 sm:p-8 text-center`} aria-live="polite">
        <div className={`inline-block px-3 py-1 rounded-full text-[13px] font-bold ${passed ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-red-500/10 text-red-700"}`}>{passed ? "PASSED" : "NOT PASSED"} · pass mark {passPct}%</div>
        <div className="mt-3 text-5xl sm:text-6xl font-bold text-zinc-900 dark:text-white">{pct.toFixed(1)}%</div>
        <div className="mt-2 text-[15px] text-zinc-600 dark:text-zinc-400">Score <b>{correct}</b> / {qs.length}</div>
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[["Correct", correct, "text-emerald-600"], ["Incorrect", wrong, "text-red-600"], ["Skipped", skipped, "text-zinc-500"], ["Time taken", mmss(Math.min(taken, minutes * 60)), "text-brand-orange"]].map(([k, v, c]) => (
            <div key={String(k)} className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3">
              <div className="text-[12px] font-semibold text-zinc-500">{k}</div>
              <div className={`text-2xl font-bold ${c}`}>{v}</div>
            </div>
          ))}
        </div>
        <div className="mt-5 text-left">
          <div className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Topic-wise score</div>
          <div className="space-y-1.5">
            {byCat.map(([c, s]) => (
              <div key={c} className="flex items-center gap-3 text-[13px]">
                <span className="w-44 shrink-0 truncate text-zinc-700 dark:text-zinc-300">{c}</span>
                <div className="flex-1 h-2 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden"><div className="h-full bg-brand-orange" style={{ width: `${(s.c / s.t) * 100}%` }} /></div>
                <span className="w-12 text-right font-semibold">{s.c}/{s.t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={start} className={`${btn} bg-brand-orange text-white`}>Retake (new random set)</button>
          <button type="button" onClick={() => setPhase("setup")} className={`${btn} border border-zinc-300 dark:border-white/15`}>Change settings</button>
        </div>
      </div>

      <div className={`${card} p-5 sm:p-7`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-[17px] font-bold text-zinc-900 dark:text-white">Review answers</h2>
          <div className="flex flex-wrap gap-1.5">
            {(["all", "correct", "incorrect", "skipped"] as const).map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-full text-[12.5px] font-bold capitalize border ${filter === f ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-transparent" : "border-zinc-300 dark:border-white/15"}`}>{f}</button>
            ))}
          </div>
        </div>
        <ol className="space-y-4">
          {shown.length === 0 && <li className="text-[14px] text-zinc-500">No questions in this filter.</li>}
          {shown.map(({ q, i }) => {
            const a = answers[i];
            return (
              <li key={q.id} className="p-4 rounded-2xl border border-zinc-200 dark:border-white/10">
                <div className="text-[12px] font-bold text-zinc-500 mb-1">Q{i + 1} · {q.category} · <span className="capitalize">{q.difficulty}</span> · {a === null ? "Skipped" : a === q.answer ? "✔ Correct" : "✘ Incorrect"}</div>
                <div className="text-[15px] font-semibold text-zinc-900 dark:text-white">{q.q}</div>
                <ul className="mt-2 space-y-1">
                  {q.order.map((oi, di) => (
                    <li key={oi} className={`px-3 py-1.5 rounded-lg text-[14px] ${oi === q.answer ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-semibold" : oi === a ? "bg-red-500/10 text-red-700 dark:text-red-300 line-through" : "text-zinc-700 dark:text-zinc-300"}`}>{"ABCD"[di]}. {q.options[oi]}</li>
                  ))}
                </ul>
                <p className="mt-2 text-[13.5px] text-zinc-600 dark:text-zinc-400"><b>Explanation:</b> {q.explanation}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
