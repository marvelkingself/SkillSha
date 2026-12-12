"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EXAMS, scoreOne, type ExamId, type Response } from "./examConfigs";
import type { AnswerKey, ExamQuestion } from "./types";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const btn = "px-4 py-2.5 rounded-xl text-[14px] font-bold transition-colors";

type Item = { q: ExamQuestion; key: AnswerKey; order: number[] };

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
const hms = (s: number) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return `${h ? h + ":" : ""}${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}`;
};
const r2 = (n: number) => Math.round(n * 100) / 100;
const isAnswered = (r: Response) => !(r === null || (Array.isArray(r) && r.length === 0) || (typeof r === "string" && r.trim() === ""));

export default function MockTestEngine({ exam }: { exam: ExamId }) {
  const cfg = EXAMS[exam];
  const isGate = exam === "gate-da" || exam === "gate-cse";
  const per1 = exam === "ltim" || exam === "ibps-so-it" ? 1 : 4;
  const saveKey = `skillsha-mock-${exam}`;
  const [saved, setSaved] = useState<null | { at: number; n: number }>(null);
  const [phase, setPhase] = useState<"setup" | "loading" | "test" | "result">("setup");
  const [variant, setVariant] = useState(-1); // -1 = full
  const [items, setItems] = useState<Item[]>([]);
  const [resp, setResp] = useState<Response[]>([]);
  const [marked, setMarked] = useState<boolean[]>([]);
  const [visited, setVisited] = useState<boolean[]>([]);
  const [cur, setCur] = useState(0);
  const [left, setLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [taken, setTaken] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "correct" | "incorrect" | "skipped">("all");
  const [loadError, setLoadError] = useState("");
  const [diff, setDiff] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [untimed, setUntimed] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const full = cfg.sections.reduce((s, x) => s + x.count, 0);
  const plan = useMemo(() => {
    if (variant < 0) return { sections: cfg.sections, minutes: cfg.minutes };
    const v = cfg.variants![variant];
    return { sections: cfg.sections.map((s) => ({ ...s, count: Math.max(1, Math.round(s.count * v.scale)) })), minutes: v.minutes };
  }, [variant, cfg]);
  const planTotal = plan.sections.reduce((s, x) => s + x.count, 0);

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const start = async () => {
    setPhase("loading");
    setLoadError("");
    try {
      const { questions, keys } = await cfg.load();
      const picked: Item[] = [];
      for (const s of plan.sections) {
        let idx = questions.map((q, i) => (q.category === s.name && (diff === "all" || q.difficulty === diff) ? i : -1)).filter((i) => i >= 0);
        idx = cfg.shuffleWithinSection ? shuffle(idx) : shuffle(idx).sort((a, b) => questions[a].marks - questions[b].marks);
        idx.slice(0, s.count).forEach((i) => {
          const q = questions[i];
          picked.push({ q, key: keys[i], order: q.type === "nat" ? [] : shuffle([0, 1, 2, 3]) });
        });
      }
      setItems(picked);
      setResp(Array(picked.length).fill(null));
      setMarked(Array(picked.length).fill(false));
      setVisited(picked.map((_, i) => i === 0));
      setCur(0);
      setLeft(plan.minutes * 60);
      setStartedAt(Date.now());
      setPhase("test");
      scrollTop();
    } catch {
      setLoadError("Could not load the question bank. Check your connection and try again.");
      setPhase("setup");
    }
  };

  const submit = useCallback(() => {
    const secs = Math.round((Date.now() - startedAt) / 1000);
    setTaken(untimed ? secs : Math.min(secs, plan.minutes * 60));
    try { localStorage.removeItem(saveKey); } catch {}
    setSaved(null);
    setConfirm(false);
    setFilter("all");
    setPhase("result");
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [startedAt, plan.minutes, saveKey, untimed]);

  // Auto-save the attempt so a refresh or accidental close does not lose answers.
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(saveKey) || "null");
      if (s && Array.isArray(s.items) && s.left > 0) setSaved({ at: s.at, n: s.items.length });
    } catch {}
  }, [saveKey]);
  useEffect(() => {
    if (phase !== "test") return;
    try { localStorage.setItem(saveKey, JSON.stringify({ variant, untimed, items, resp, marked, visited, cur, left, total: plan.minutes * 60, at: Date.now() })); } catch {}
  }, [phase, variant, untimed, items, resp, marked, visited, cur, left, plan.minutes, saveKey]);
  const resume = () => {
    try {
      const s = JSON.parse(localStorage.getItem(saveKey) || "null");
      if (!s) return;
      setVariant(s.variant); setUntimed(!!s.untimed); setItems(s.items); setResp(s.resp); setMarked(s.marked); setVisited(s.visited); setCur(s.cur); setLeft(s.left);
      setStartedAt(Date.now() - (s.total - s.left) * 1000);
      setPhase("test");
    } catch { setSaved(null); }
  };

  useEffect(() => {
    if (phase !== "test") return;
    if (untimed) return;
    const id = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(id);
  }, [phase, untimed]);
  useEffect(() => { if (phase === "test" && !untimed && left <= 0) submit(); }, [left, phase, submit, untimed]);
  useEffect(() => {
    if (phase !== "test") return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  const go = (i: number) => {
    if (i < 0 || i >= items.length) return;
    setCur(i);
    setVisited((v) => v.map((x, j) => (j === i ? true : x)));
    setPaletteOpen(false);
  };
  const setR = (r: Response) => setResp((a) => a.map((x, j) => (j === cur ? r : x)));

  const results = useMemo(() => {
    if (phase !== "result") return null;
    const per = items.map((it, i) => scoreOne(exam, it.q, it.key, resp[i]));
    const total = per.reduce((s, p) => s + p.marks, 0);
    const max = items.reduce((s, it) => s + (isGate ? it.q.marks : per1), 0);
    const bySec = plan.sections.map((s) => {
      const ids = items.map((it, i) => (it.q.category === s.name ? i : -1)).filter((i) => i >= 0);
      const c = ids.filter((i) => per[i].verdict === "correct").length;
      const w = ids.filter((i) => per[i].verdict === "incorrect").length;
      const marks = ids.reduce((x, i) => x + per[i].marks, 0);
      const smax = ids.reduce((x, i) => x + (isGate ? items[i].q.marks : per1), 0);
      return { name: s.name, n: ids.length, c, w, u: ids.length - c - w, marks, max: smax };
    });
    const c = per.filter((p) => p.verdict === "correct").length;
    const w = per.filter((p) => p.verdict === "incorrect").length;
    return { per, total, max, bySec, c, w, u: items.length - c - w };
  }, [phase, items, resp, exam, plan.sections]);

  /* ---------------- Setup ---------------- */
  if (phase === "setup" || phase === "loading") {
    return (
      <div ref={topRef} className={`${card} p-5 sm:p-8 max-w-4xl mx-auto scroll-mt-28`}>
        <div className="grid gap-4 sm:grid-cols-3">
          {[["Questions", String(planTotal)], ["Duration", `${plan.minutes} min`], ["Sections", String(plan.sections.length)]].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-4">
              <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">{k}</div>
              <div className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">{v}</div>
            </div>
          ))}
        </div>
        {cfg.variants && (
          <fieldset className="mt-5">
            <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Test length</legend>
            <div className="flex flex-wrap gap-2">
              {[{ label: `Full mock – ${full} questions, ${cfg.minutes} min`, i: -1 }, ...cfg.variants.map((v, i) => ({ label: v.label, i }))].map((o) => (
                <button key={o.i} type="button" aria-pressed={variant === o.i} onClick={() => setVariant(o.i)}
                  className={`${btn} border ${variant === o.i ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15 text-zinc-700 dark:text-zinc-300 hover:border-brand-orange/50"}`}>{o.label}</button>
              ))}
            </div>
          </fieldset>
        )}
        {(cfg.difficultyFilter || cfg.allowUntimed) && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {cfg.difficultyFilter && (
              <fieldset>
                <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Difficulty</legend>
                <div className="flex flex-wrap gap-2">
                  {(["all", "easy", "medium", "hard"] as const).map((d) => (
                    <button key={d} type="button" aria-pressed={diff === d} onClick={() => setDiff(d)}
                      className={`${btn} border capitalize ${diff === d ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15 text-zinc-700 dark:text-zinc-300 hover:border-brand-orange/50"}`}>{d === "all" ? "Mixed" : d}</button>
                  ))}
                </div>
                {diff !== "all" && <p className="mt-2 text-[12px] text-zinc-500">Single-difficulty tests use every matching question up to each section&apos;s count, so a section may have fewer questions.</p>}
              </fieldset>
            )}
            {cfg.allowUntimed && (
              <fieldset>
                <legend className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-2">Mode</legend>
                <div className="flex flex-wrap gap-2">
                  {[[false, `Timed – ${plan.minutes} min`], [true, "Untimed practice"]].map(([v, l]) => (
                    <button key={String(v)} type="button" aria-pressed={untimed === v} onClick={() => setUntimed(v as boolean)}
                      className={`${btn} border ${untimed === v ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15 text-zinc-700 dark:text-zinc-300 hover:border-brand-orange/50"}`}>{l as string}</button>
                  ))}
                </div>
              </fieldset>
            )}
          </div>
        )}
        <div className="mt-5 overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Section</th><th className="py-2.5 px-4">Questions</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {plan.sections.map((s) => <tr key={s.name}><td className="py-2 px-4">{s.name}</td><td className="py-2 px-4 font-semibold">{s.count}</td></tr>)}
            </tbody>
          </table>
        </div>
        <ul className="mt-5 space-y-1.5 text-[13px] text-zinc-600 dark:text-zinc-400 list-disc pl-5">
          {cfg.markingText.map((t) => <li key={t}>{t}</li>)}
          <li>{untimed ? "Untimed mode: there is no countdown – submit whenever you are ready." : "The timer starts when you press Start and the test submits automatically when it reaches zero."}</li>
        </ul>
        {saved && phase === "setup" && (
          <div className="mt-5 rounded-2xl border border-brand-orange/40 bg-brand-orange/5 p-4 flex flex-wrap items-center justify-between gap-3 text-[14px]">
            <span>You have an unfinished attempt ({saved.n} questions) saved on this device.</span>
            <span className="flex gap-2"><button type="button" onClick={resume} className={`${btn} bg-brand-orange text-white`}>Resume attempt</button><button type="button" onClick={() => { try { localStorage.removeItem(saveKey); } catch {} setSaved(null); }} className={`${btn} border border-zinc-300 dark:border-white/15`}>Discard</button></span>
          </div>
        )}
        {loadError && <p role="alert" className="mt-4 text-[13px] font-semibold text-red-600">{loadError}</p>}
        <button type="button" onClick={start} disabled={phase === "loading"} className={`${btn} mt-6 w-full sm:w-auto bg-brand-orange text-white hover:opacity-90 disabled:opacity-60 px-8 py-3 text-[15px]`}>
          {phase === "loading" ? "Loading questions…" : `Start ${cfg.name} mock test`}
        </button>
      </div>
    );
  }

  /* ---------------- Result ---------------- */
  if (phase === "result" && results) {
    const pct = results.max ? Math.max(0, results.total) / results.max : 0;
    const shown = items.map((it, i) => ({ it, i, v: results.per[i] })).filter((x) => filter === "all" || x.v.verdict === filter || (filter === "incorrect" && x.v.verdict === "partial"));
    return (
      <div ref={topRef} className="max-w-5xl mx-auto space-y-6 scroll-mt-28">
        <div className={`${card} p-5 sm:p-8`}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="relative w-36 h-36 shrink-0 mx-auto sm:mx-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90" aria-hidden="true">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="3" className="text-zinc-200 dark:text-white/10" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${pct * 100} 100`} className="text-brand-orange" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-2xl font-bold text-zinc-900 dark:text-white">{r2(results.total)}</div>
                <div className="text-[12px] text-zinc-500">of {results.max}</div>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[["Correct", results.c, "text-emerald-600"], ["Incorrect", results.w, "text-red-600"], ["Unanswered", results.u, "text-zinc-500"], ["Time taken", hms(taken), "text-zinc-900 dark:text-white"]].map(([k, v, cl]) => (
                <div key={k as string} className="rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 p-3">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">{k}</div>
                  <div className={`text-xl font-bold mt-0.5 ${cl}`}>{v}</div>
                </div>
              ))}
              <div className="col-span-2 sm:col-span-4 text-[13px] text-zinc-600 dark:text-zinc-400">
                Accuracy: <b>{results.c + results.w ? Math.round((results.c / (results.c + results.w)) * 100) : 0}%</b> of attempted questions. {isGate ? "Practice score only – not a GATE score." : exam === "ltim" ? "Practice score: +1 per correct answer, no negative marking." : exam === "ibps-so-it" ? "Practice score using +1 / −0.25 marking – not an official IBPS score." : "Practice score using +4 / −1 marking."}
              </div>
            </div>
          </div>
        </div>

        <div className={`${card} p-5 sm:p-8`}>
          <h2 className="text-[17px] font-bold text-zinc-900 dark:text-white mb-4">Section-wise performance</h2>
          <div className="space-y-4">
            {results.bySec.map((s) => (
              <div key={s.name}>
                <div className="flex flex-wrap justify-between gap-2 text-[14px]">
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{s.name}</span>
                  <span className="text-zinc-600 dark:text-zinc-400">{r2(s.marks)} / {s.max} · ✓ {s.c} · ✗ {s.w} · – {s.u}</span>
                </div>
                <div className="mt-1.5 h-2.5 rounded-full bg-zinc-100 dark:bg-white/10 overflow-hidden flex" aria-hidden="true">
                  <div className="bg-emerald-500" style={{ width: `${(s.c / Math.max(1, s.n)) * 100}%` }} />
                  <div className="bg-red-500" style={{ width: `${(s.w / Math.max(1, s.n)) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${card} p-5 sm:p-8`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-[17px] font-bold text-zinc-900 dark:text-white">Review answers</h2>
            <div className="flex flex-wrap gap-2">
              {(["all", "correct", "incorrect", "skipped"] as const).map((f) => (
                <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-full text-[13px] font-bold capitalize border ${filter === f ? "bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900" : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400"}`}>{f}</button>
              ))}
            </div>
          </div>
          <ol className="space-y-4">
            {shown.map(({ it, i, v }) => {
              const r = resp[i];
              const ans = it.key.answer;
              const isCorrectOpt = (o: number) => (it.key.type === "msq" ? (ans as number[]).includes(o) : ans === o);
              const picked = (o: number) => (Array.isArray(r) ? r.includes(o) : r === o);
              return (
                <li key={i} className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold">
                    <span className="text-zinc-500">Q{i + 1} · {it.q.category}</span>
                    <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/10 uppercase">{it.q.type}</span>
                    {isGate && <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/10">{it.q.marks} mark{it.q.marks > 1 ? "s" : ""}</span>}
                    <span className={`ml-auto px-2 py-0.5 rounded-full ${v.verdict === "correct" ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : v.verdict === "skipped" ? "bg-zinc-100 dark:bg-white/10 text-zinc-500" : "bg-red-500/10 text-red-700 dark:text-red-400"}`}>{v.verdict} ({v.marks > 0 ? "+" : ""}{r2(v.marks)})</span>
                  </div>
                  <p className="mt-2 text-[15px] text-zinc-900 dark:text-white whitespace-pre-line">{it.q.q}</p>
                  {it.q.type === "nat" ? (
                    <p className="mt-2 text-[14px]">Your answer: <b>{isAnswered(r) ? String(r) : "—"}</b> · Accepted range: <b>{(ans as number[])[0]} to {(ans as number[])[1]}</b></p>
                  ) : (
                    <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                      {it.order.map((o) => (
                        <li key={o} className={`px-3 py-2 rounded-xl text-[14px] border ${isCorrectOpt(o) ? "border-emerald-500/50 bg-emerald-500/10" : picked(o) ? "border-red-500/50 bg-red-500/10" : "border-zinc-200 dark:border-white/10"}`}>
                          {it.q.options[o]} {isCorrectOpt(o) && "✓"} {picked(o) && !isCorrectOpt(o) && "✗"}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-2 text-[13px] text-zinc-600 dark:text-zinc-400"><b>Explanation:</b> {it.key.explanation}</p>
                </li>
              );
            })}
          </ol>
          {!shown.length && <p className="text-[14px] text-zinc-500">No questions in this filter.</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => { setPhase("setup"); scrollTop(); }} className={`${btn} bg-brand-orange text-white`}>Retake test</button>
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- Test ---------------- */
  const it = items[cur];
  const r = resp[cur];
  const answeredN = resp.filter(isAnswered).length;
  const markedN = marked.filter(Boolean).length;
  const status = (i: number) => {
    const a = isAnswered(resp[i]);
    if (marked[i]) return a ? "answered-marked" : "marked";
    if (a) return "answered";
    return visited[i] ? "not-answered" : "not-visited";
  };
  const styleOf: Record<string, string> = {
    "not-visited": "bg-zinc-100 dark:bg-white/10 text-zinc-600 dark:text-zinc-300",
    "not-answered": "bg-red-500 text-white",
    answered: "bg-emerald-500 text-white",
    marked: "bg-violet-500 text-white",
    "answered-marked": "bg-violet-500 text-white ring-2 ring-emerald-400",
  };
  const secStart = (name: string) => items.findIndex((x) => x.q.category === name);

  const palette = (
    <div>
      <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-3">
        {[["answered", "Answered"], ["not-answered", "Not answered"], ["marked", "Marked"], ["not-visited", "Not visited"]].map(([k, l]) => (
          <span key={k} className="flex items-center gap-1.5"><span className={`w-3.5 h-3.5 rounded ${styleOf[k]}`} />{l}</span>
        ))}
      </div>
      {plan.sections.map((s) => {
        const ids = items.map((x, i) => (x.q.category === s.name ? i : -1)).filter((i) => i >= 0);
        return (
          <div key={s.name} className="mb-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">{s.name}</div>
            <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1.5">
              {ids.map((i) => (
                <button key={i} type="button" onClick={() => go(i)} aria-label={`Question ${i + 1}, ${status(i).replace("-", " ")}`} aria-current={i === cur}
                  className={`h-8 rounded-lg text-[12px] font-bold ${styleOf[status(i)]} ${i === cur ? "outline outline-2 outline-offset-1 outline-brand-orange" : ""}`}>{i + 1}</button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div ref={topRef} className="max-w-6xl mx-auto scroll-mt-28">
      <div className={`${card} p-3 sm:p-4 mb-4 flex flex-wrap items-center gap-3 sticky top-20 z-20 backdrop-blur`}>
        <div className="font-bold text-zinc-900 dark:text-white text-[15px]">{cfg.name} mock</div>
        <div className="text-[13px] text-zinc-500">{answeredN}/{items.length} answered · {markedN} marked</div>
        <div role="timer" aria-live="off" className={`ml-auto font-mono text-[18px] font-bold px-3 py-1 rounded-xl ${!untimed && left <= 300 ? "bg-red-500/10 text-red-600" : "bg-zinc-100 dark:bg-white/10 text-zinc-900 dark:text-white"}`}>{untimed ? "Untimed" : hms(Math.max(0, left))}</div>
        <button type="button" onClick={() => setPaletteOpen((o) => !o)} className={`${btn} lg:hidden border border-zinc-300 dark:border-white/15`} aria-expanded={paletteOpen}>Palette</button>
        <button type="button" onClick={() => setConfirm(true)} className={`${btn} bg-zinc-900 text-white dark:bg-white dark:text-zinc-900`}>Submit</button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-2" role="tablist" aria-label="Sections">
        {plan.sections.map((s) => (
          <button key={s.name} type="button" role="tab" aria-selected={it.q.category === s.name} onClick={() => go(secStart(s.name))}
            className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-bold border ${it.q.category === s.name ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/15 text-zinc-600 dark:text-zinc-400"}`}>{s.name}</button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className={`${card} p-5 sm:p-7`}>
          <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold text-zinc-500">
            <span>Question {cur + 1} of {items.length}</span>
            <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/10 uppercase">{it.q.type === "mcq" ? "Single correct" : it.q.type === "msq" ? "One or more correct" : "Numerical answer"}</span>
            <span className="px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-white/10">{isGate ? `${it.q.marks} mark${it.q.marks > 1 ? "s" : ""}${it.q.type === "mcq" ? ` · −${it.q.marks === 1 ? "1/3" : "2/3"}` : " · no negative"}` : exam === "ltim" ? "+1, no negative" : "+4 / $11"}</span>
          </div>
          <p className="mt-3 text-[16px] sm:text-[17px] leading-relaxed text-zinc-900 dark:text-white whitespace-pre-line">{it.q.q}</p>

          {it.q.type === "nat" ? (
            <div className="mt-5">
              <label htmlFor="nat" className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">Your numerical answer</label>
              <input id="nat" inputMode="decimal" autoComplete="off" value={typeof r === "string" ? r : ""} onChange={(e) => setR(e.target.value.replace(/[^0-9.\-]/g, ""))}
                className="w-full sm:w-64 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-4 py-3 text-[16px] font-mono focus:outline-none focus:ring-2 focus:ring-brand-orange/40" placeholder="e.g. 0.25" />
            </div>
          ) : (
            <div className="mt-5 grid gap-2.5" role={it.q.type === "mcq" ? "radiogroup" : "group"} aria-label="Options">
              {it.order.map((o, di) => {
                const sel = Array.isArray(r) ? r.includes(o) : r === o;
                const toggle = () => {
                  if (it.q.type === "msq") {
                    const arr = Array.isArray(r) ? r : [];
                    setR(sel ? arr.filter((x) => x !== o) : [...arr, o]);
                  } else setR(o);
                };
                return (
                  <button key={o} type="button" role={it.q.type === "mcq" ? "radio" : "checkbox"} aria-checked={sel} onClick={toggle}
                    className={`flex items-start gap-3 text-left px-4 py-3 rounded-2xl border text-[15px] transition-colors ${sel ? "border-brand-orange bg-brand-orange/10" : "border-zinc-200 dark:border-white/10 hover:border-brand-orange/40"}`}>
                    <span className={`shrink-0 w-7 h-7 ${it.q.type === "msq" ? "rounded-md" : "rounded-full"} border flex items-center justify-center text-[12px] font-bold ${sel ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-300 dark:border-white/20 text-zinc-500"}`}>{String.fromCharCode(65 + di)}</span>
                    <span className="text-zinc-800 dark:text-zinc-200 pt-0.5">{it.q.options[o]}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" onClick={() => go(cur - 1)} disabled={cur === 0} className={`${btn} border border-zinc-300 dark:border-white/15 disabled:opacity-40`}>Previous</button>
            <button type="button" onClick={() => setR(it.q.type === "msq" ? [] : null)} className={`${btn} border border-zinc-300 dark:border-white/15`}>Clear response</button>
            <button type="button" onClick={() => { setMarked((m) => m.map((x, j) => (j === cur ? !x : x))); }} className={`${btn} border border-violet-400 text-violet-700 dark:text-violet-300`} aria-pressed={marked[cur]}>{marked[cur] ? "Unmark review" : "Mark for review"}</button>
            <button type="button" onClick={() => (cur < items.length - 1 ? go(cur + 1) : setConfirm(true))} className={`${btn} ml-auto bg-brand-orange text-white`}>{cur < items.length - 1 ? "Save & next" : "Finish"}</button>
          </div>
        </div>

        <aside className={`${card} p-4 h-fit lg:sticky lg:top-40 ${paletteOpen ? "block" : "hidden"} lg:block`} aria-label="Question palette">{palette}</aside>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="submit-title">
          <div className={`${card} bg-white dark:bg-zinc-900 p-6 max-w-sm w-full`}>
            <h3 id="submit-title" className="text-[17px] font-bold text-zinc-900 dark:text-white">Submit the test?</h3>
            <p className="mt-2 text-[14px] text-zinc-600 dark:text-zinc-400">Answered {answeredN} of {items.length}. {items.length - answeredN} unanswered, {markedN} marked for review. Marked questions with an answer are scored.</p>
            <div className="mt-5 flex gap-2 justify-end">
              <button type="button" onClick={() => setConfirm(false)} className={`${btn} border border-zinc-300 dark:border-white/15`}>Keep going</button>
              <button type="button" onClick={submit} className={`${btn} bg-brand-orange text-white`}>Submit now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
