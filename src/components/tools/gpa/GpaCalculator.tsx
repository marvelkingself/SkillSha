"use client";

import { useEffect, useMemo, useState } from "react";
import { SCHEMES, computeGPA, type Grade, type UniversityKey } from "@/lib/grading/schemes";

type Subject = { id: string; name: string; credits: string; grade: string };
type Semester = { id: string; name: string; subjects: Subject[] };

type Props = {
  university: UniversityKey;
  mode: "sgpa" | "cgpa";
  storageKey: string;
  subjectPlaceholder?: string;
  semesterLabel?: string; // e.g. "Semester" or "Term"
  resultLabel?: string; // "SGPA" | "GPA"
  allowExcludeFailed?: boolean;
};

const uid = () => Math.random().toString(36).slice(2, 9);
const blankSubject = (n: number): Subject => ({ id: uid(), name: "", credits: "", grade: "" });
const blankSemester = (n: number, label: string): Semester => ({
  id: uid(),
  name: `${label} ${n}`,
  subjects: [blankSubject(1), blankSubject(2), blankSubject(3), blankSubject(4)],
});

const parseCredits = (v: string) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n >= 0 && n <= 30 ? n : NaN;
};

const inputCls =
  "w-full px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white text-[14px] font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition";

export default function GpaCalculator({
  university,
  mode,
  storageKey,
  subjectPlaceholder = "Subject name / code",
  semesterLabel = "Semester",
  resultLabel = "SGPA",
  allowExcludeFailed = false,
}: Props) {
  const schemes = SCHEMES[university];
  const [schemeId, setSchemeId] = useState(schemes[0].id);
  const [custom, setCustom] = useState<Grade[] | null>(null);
  const [showCustom, setShowCustom] = useState(false);
  const [excludeFailed, setExcludeFailed] = useState(false);
  const [semesters, setSemesters] = useState<Semester[]>(() => [blankSemester(1, semesterLabel)]);
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // Restore from localStorage (client only, avoids hydration mismatch)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const s = JSON.parse(raw);
        if (Array.isArray(s.semesters) && s.semesters.length) setSemesters(s.semesters);
        if (s.custom) setCustom(s.custom);
        if (typeof s.excludeFailed === "boolean") setExcludeFailed(s.excludeFailed);
      }
    } catch {}
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ semesters, custom, excludeFailed }));
    } catch {}
  }, [semesters, custom, excludeFailed, loaded, storageKey]);

  const baseGrades = schemes.find((s) => s.id === schemeId)!.grades;
  const grades = custom ?? baseGrades;
  const pointsOf = (g: string) => grades.find((x) => x.grade === g);

  const results = useMemo(() => {
    const perSem = semesters.map((sem) => {
      const rows = sem.subjects.map((s) => {
        const c = parseCredits(s.credits);
        const gr = pointsOf(s.grade);
        const valid = Number.isFinite(c) && c > 0 && !!gr;
        const counted = valid && !(excludeFailed && gr!.fail);
        return { ...s, c, gp: gr?.points ?? 0, fail: !!gr?.fail, valid, counted, badCredits: s.credits !== "" && !Number.isFinite(c) };
      });
      const r = computeGPA(rows.filter((x) => x.counted).map((x) => ({ credits: x.c, points: x.gp })));
      return { sem, rows, ...r };
    });
    const all = computeGPA(perSem.flatMap((p) => p.rows.filter((x) => x.counted).map((x) => ({ credits: x.c, points: x.gp }))));
    const earned = perSem.reduce((a, p) => a + p.rows.filter((x) => x.valid && !x.fail).reduce((s, x) => s + x.c, 0), 0);
    return { perSem, all, earned };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [semesters, grades, excludeFailed]);

  const updateSubject = (semId: string, subId: string, key: keyof Subject, val: string) =>
    setSemesters((p) => p.map((s) => (s.id !== semId ? s : { ...s, subjects: s.subjects.map((x) => (x.id === subId ? { ...x, [key]: val } : x)) })));

  const addSubject = (semId: string) =>
    setSemesters((p) => p.map((s) => (s.id === semId ? { ...s, subjects: [...s.subjects, blankSubject(s.subjects.length + 1)] } : s)));

  const removeSubject = (semId: string, subId: string) =>
    setSemesters((p) => p.map((s) => (s.id === semId ? { ...s, subjects: s.subjects.filter((x) => x.id !== subId) } : s)));

  const addSemester = () => {
    setSemesters((p) => [...p, blankSemester(p.length + 1, semesterLabel)]);
    setActive(semesters.length);
  };
  const removeSemester = (idx: number) => {
    if (semesters.length === 1) return;
    setSemesters((p) => p.filter((_, i) => i !== idx));
    setActive((a) => Math.max(0, a >= idx ? a - 1 : a));
  };
  const reset = () => {
    setSemesters([blankSemester(1, semesterLabel)]);
    setActive(0);
    setCustom(null);
    setExcludeFailed(false);
  };

  const cur = results.perSem[Math.min(active, results.perSem.length - 1)];
  const fmt = (n: number) => (Number.isFinite(n) ? n.toFixed(2) : "0.00");
  const showCgpa = mode === "cgpa" || semesters.length > 1;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="p-4 sm:p-7 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-zinc-900/40 shadow-[0_8px_40px_rgba(0,0,0,0.04)]">
        {/* Scheme bar */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <label htmlFor={`${storageKey}-scheme`} className="text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Grading scheme</label>
          <select id={`${storageKey}-scheme`} value={schemeId} onChange={(e) => { setSchemeId(e.target.value); setCustom(null); }}
            className="px-3 py-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[13px] font-semibold">
            {schemes.map((s) => <option key={s.id} value={s.id}>{s.name}{custom ? " (customised)" : ""}</option>)}
          </select>
          <button type="button" onClick={() => setShowCustom((v) => !v)} aria-expanded={showCustom}
            className="px-3 py-2 rounded-xl text-[12px] font-bold border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:border-brand-orange/40">
            {showCustom ? "Hide grade points" : "View / edit grade points"}
          </button>
          {allowExcludeFailed && (
            <label className="flex items-center gap-2 text-[12.5px] font-semibold text-zinc-600 dark:text-zinc-300 cursor-pointer">
              <input type="checkbox" checked={excludeFailed} onChange={(e) => setExcludeFailed(e.target.checked)} className="accent-[var(--color-brand-orange)] w-4 h-4" />
              Exclude failed (0-point) credits
            </label>
          )}
        </div>

        {showCustom && (
          <div className="mb-6 p-4 rounded-2xl border border-dashed border-zinc-300 dark:border-white/15">
            <p className="text-[12.5px] text-zinc-500 mb-3">
              These are the published points for the selected scheme. If your programme or batch uses different values, edit them here — your changes are saved in this browser only.
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-2">
              {grades.map((g, i) => (
                <label key={g.grade} className="flex flex-col gap-1 text-[12px] font-bold text-zinc-700 dark:text-zinc-300">
                  {g.grade}
                  <input type="number" step="any" min={0} max={10} value={g.points}
                    onChange={(e) => {
                      const v = Math.max(0, Math.min(10, parseFloat(e.target.value) || 0));
                      setCustom(grades.map((x, j) => (j === i ? { ...x, points: v } : x)));
                    }}
                    className="px-2 py-1.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[13px]" />
                </label>
              ))}
            </div>
            {custom && (
              <button type="button" onClick={() => setCustom(null)} className="mt-3 text-[12px] font-bold text-brand-orange underline underline-offset-4">
                Restore official values
              </button>
            )}
          </div>
        )}

        {/* Semester tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 -mx-1 px-1" role="tablist">
          {semesters.map((s, i) => (
            <button key={s.id} role="tab" aria-selected={i === active} type="button" onClick={() => setActive(i)}
              className={`shrink-0 px-4 py-2 rounded-xl text-[13px] font-bold border transition ${i === active ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300"}`}>
              {s.name}
              {results.perSem[i]?.credits > 0 && <span className="ml-1.5 opacity-80 font-semibold">· {fmt(results.perSem[i].gpa)}</span>}
            </button>
          ))}
          <button type="button" onClick={addSemester}
            className="shrink-0 px-3 py-2 rounded-xl text-[13px] font-bold border border-dashed border-brand-orange/50 text-brand-orange hover:bg-brand-orange/10">
            + Add {semesterLabel.toLowerCase()}
          </button>
        </div>

        {cur && (
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <input aria-label={`${semesterLabel} name`} value={cur.sem.name}
                onChange={(e) => setSemesters((p) => p.map((s) => (s.id === cur.sem.id ? { ...s, name: e.target.value } : s)))}
                className="px-3 py-1.5 rounded-lg border border-transparent hover:border-zinc-200 dark:hover:border-white/10 bg-transparent text-[15px] font-bold text-zinc-900 dark:text-white w-48" />
              {semesters.length > 1 && (
                <button type="button" onClick={() => removeSemester(active)} className="text-[12px] font-bold text-rose-600 hover:underline">
                  Remove {semesterLabel.toLowerCase()}
                </button>
              )}
            </div>

            <div className="hidden sm:grid grid-cols-[1.6fr_0.7fr_1fr_0.6fr_auto] gap-2 px-1 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              <span>Subject</span><span>Credits</span><span>Grade</span><span className="text-right">C × GP</span><span className="w-8" />
            </div>

            <div className="space-y-2">
              {cur.rows.map((r, idx) => (
                <div key={r.id} className="grid grid-cols-2 sm:grid-cols-[1.6fr_0.7fr_1fr_0.6fr_auto] gap-2 items-center p-2 sm:p-1 rounded-xl sm:rounded-none bg-zinc-50/70 dark:bg-white/[0.02] sm:bg-transparent">
                  <input aria-label={`Subject ${idx + 1} name`} placeholder={`${subjectPlaceholder} ${idx + 1}`} value={r.name}
                    onChange={(e) => updateSubject(cur.sem.id, r.id, "name", e.target.value)} className={`${inputCls} col-span-2 sm:col-span-1`} />
                  <input aria-label={`Subject ${idx + 1} credits`} type="number" inputMode="decimal" min={0} max={30} step="0.5" placeholder="Credits"
                    value={r.credits} onChange={(e) => updateSubject(cur.sem.id, r.id, "credits", e.target.value)}
                    className={`${inputCls} ${r.badCredits ? "border-rose-500 focus:ring-rose-500/30" : ""}`} />
                  <select aria-label={`Subject ${idx + 1} grade`} value={r.grade} onChange={(e) => updateSubject(cur.sem.id, r.id, "grade", e.target.value)} className={inputCls}>
                    <option value="">Grade</option>
                    {grades.map((g) => <option key={g.grade} value={g.grade}>{g.grade} ({g.points})</option>)}
                  </select>
                  <span className="text-right text-[14px] font-bold text-zinc-800 dark:text-zinc-200 tabular-nums">
                    {r.valid ? (r.counted ? fmt(r.c * r.gp) : "excl.") : "—"}
                  </span>
                  <button type="button" aria-label={`Remove subject ${idx + 1}`} onClick={() => removeSubject(cur.sem.id, r.id)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-rose-600 hover:bg-rose-500/10 justify-self-end">
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {cur.rows.some((r) => r.badCredits) && <p className="mt-2 text-[12.5px] font-semibold text-rose-600">Credits must be a number between 0 and 30.</p>}

            <div className="flex flex-wrap gap-2 mt-4">
              <button type="button" onClick={() => addSubject(cur.sem.id)}
                className="px-4 py-2.5 rounded-xl text-[13px] font-bold border border-brand-orange/40 text-brand-orange hover:bg-brand-orange/10">+ Add subject</button>
              <button type="button" onClick={reset}
                className="px-4 py-2.5 rounded-xl text-[13px] font-bold border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:border-rose-400 hover:text-rose-600">Reset calculator</button>
            </div>
          </div>
        )}

        {/* Results */}
        <div className={`mt-7 grid gap-3 ${showCgpa ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2 lg:grid-cols-3"}`} aria-live="polite">
          <ResultCard label={`${cur?.sem.name ?? semesterLabel} ${resultLabel}`} value={fmt(cur?.gpa ?? 0)} highlight={!showCgpa} />
          {showCgpa && <ResultCard label="Overall CGPA" value={fmt(results.all.gpa)} highlight />}
          <ResultCard label="Credits counted" value={String(showCgpa ? results.all.credits : cur?.credits ?? 0)} />
          <ResultCard label="Weighted grade points" value={fmt(showCgpa ? results.all.weighted : cur?.weighted ?? 0)} />
        </div>

        {/* Breakdown */}
        {results.all.credits > 0 && (
          <details className="mt-5 group" open>
            <summary className="cursor-pointer text-[13px] font-bold text-zinc-700 dark:text-zinc-300 list-none">
              <span className="group-open:hidden">▸</span><span className="hidden group-open:inline">▾</span> Calculation breakdown
            </summary>
            <div className="mt-3 space-y-3 text-[13.5px] text-zinc-700 dark:text-zinc-300 font-mono overflow-x-auto">
              {results.perSem.filter((p) => p.credits > 0).map((p) => (
                <div key={p.sem.id} className="p-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/5">
                  <div className="font-sans font-bold text-zinc-900 dark:text-white mb-1">{p.sem.name}</div>
                  <div className="whitespace-nowrap">
                    {resultLabel} = ({p.rows.filter((x) => x.counted).map((x) => `${x.c}×${x.gp}`).join(" + ")}) ÷ {p.credits}
                  </div>
                  <div className="whitespace-nowrap">= {fmt(p.weighted)} ÷ {p.credits} = <b className="text-brand-orange">{fmt(p.gpa)}</b></div>
                </div>
              ))}
              {showCgpa && (
                <div className="p-3 rounded-xl bg-brand-orange/[0.06] border border-brand-orange/20">
                  CGPA = Σ(C × GP) ÷ ΣC = {fmt(results.all.weighted)} ÷ {results.all.credits} = <b className="text-brand-orange">{fmt(results.all.gpa)}</b>
                  <div className="font-sans text-[12.5px] mt-1 text-zinc-500">Credits cleared (excluding failed grades): {results.earned}</div>
                </div>
              )}
            </div>
          </details>
        )}

        <p className="mt-5 text-[12px] text-zinc-500 leading-relaxed">
          Results are estimates based on the selected grading scheme. Your official {resultLabel}/CGPA is the one on your university grade card or portal.
        </p>
      </div>
    </div>
  );
}

function ResultCard({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`p-4 rounded-2xl border transition ${highlight ? "border-brand-orange/30 bg-gradient-to-br from-brand-orange/[0.08] to-transparent" : "border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/60"}`}>
      <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 truncate">{label}</p>
      <p className={`mt-1 font-black tabular-nums ${highlight ? "text-3xl sm:text-4xl text-brand-orange" : "text-2xl text-zinc-900 dark:text-white"}`}>{value}</p>
    </div>
  );
}
