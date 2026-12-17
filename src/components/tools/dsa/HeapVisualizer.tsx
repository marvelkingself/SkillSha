"use client";

import { useMemo, useState } from "react";
import { heapBuild, heapExtract, heapifyAt, heapInsert, isHeap, type HeapMode, type HeapStep } from "./heap";
import { useStepPlayer } from "./useStepPlayer";
import PlayerControls from "./PlayerControls";

const MAX = 31;
const W = 720;
const LEVEL_H = 72;
const R = 18;

const card = "rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/50 p-4 md:p-5";
const input = "px-3 py-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[14px] text-zinc-900 dark:text-white w-full";
const btn = "px-3 py-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200 hover:border-brand-orange/50 disabled:opacity-40";
const primary = "px-3 py-2 rounded-lg bg-brand-orange text-white text-[13px] font-bold disabled:opacity-40";

function pos(i: number) {
  const d = Math.floor(Math.log2(i + 1));
  const k = i - (2 ** d - 1);
  return { x: ((k + 0.5) / 2 ** d) * W, y: 30 + d * LEVEL_H };
}

function parseList(s: string): number[] {
  return s.split(/[\s,]+/).filter(Boolean).map(Number).filter((n) => Number.isFinite(n)).slice(0, MAX);
}

const SAMPLE = [42, 17, 8, 23, 4, 15, 31, 9, 50, 2];

export default function HeapVisualizer() {
  const [mode, setMode] = useState<HeapMode>("min");
  const [heap, setHeap] = useState<number[]>(() => heapBuild(SAMPLE, "min").result);
  const [val, setVal] = useState("12");
  const [list, setList] = useState(SAMPLE.join(", "));
  const [idx, setIdx] = useState("0");
  const [history, setHistory] = useState<string[]>(["Built a min-heap from the sample array"]);
  const [error, setError] = useState("");
  const player = useStepPlayer<HeapStep>();

  const step = player.current;
  const arr = step ? step.arr : heap;
  const hi = new Set<number>([step?.i, step?.j].filter((x): x is number => x !== undefined));
  const kind = step?.kind;
  const levels = arr.length ? Math.floor(Math.log2(arr.length)) + 1 : 1;
  const H = 30 + (levels - 1) * LEVEL_H + 34;

  const run = (label: string, res: { steps: HeapStep[]; result: number[] }) => {
    setError("");
    setHeap(res.result);
    player.load(res.steps);
    setHistory((h) => [label, ...h].slice(0, 30));
  };

  const doInsert = () => {
    const v = Number(val);
    if (val.trim() === "" || !Number.isFinite(v)) return setError("Enter a number to insert.");
    if (heap.length >= MAX) return setError(`This visualizer holds up to ${MAX} elements (5 levels).`);
    run(`Insert ${v}`, heapInsert(heap, v, mode));
  };
  const doExtract = () => {
    if (!heap.length) return setError("The heap is empty.");
    const r = heapExtract(heap, mode);
    run(`Extract ${mode} → ${r.removed}`, r);
  };
  const doBuild = () => {
    const a = parseList(list);
    if (!a.length) return setError("Enter numbers separated by commas or spaces.");
    run(`Build ${mode}-heap from [${a.join(", ")}]`, heapBuild(a, mode));
  };
  const doHeapify = () => {
    const i = Number(idx);
    if (!Number.isInteger(i) || i < 0 || i >= heap.length) return setError(`Index must be between 0 and ${heap.length - 1}.`);
    run(`Heapify at index ${i}`, heapifyAt(heap, i, mode));
  };
  const switchMode = (m: HeapMode) => {
    if (m === mode) return;
    setMode(m);
    const r = heapBuild(heap, m);
    setError("");
    setHeap(r.result);
    player.load(r.steps);
    setHistory((h) => [`Switched to ${m}-heap (rebuilt)`, ...h].slice(0, 30));
  };
  const reset = () => {
    player.reset();
    setHeap([]);
    setHistory([]);
    setError("");
  };

  const sel = step?.i ?? (arr.length ? 0 : undefined);
  const info = useMemo(() => {
    if (sel === undefined || sel >= arr.length) return null;
    const p = sel > 0 ? Math.floor((sel - 1) / 2) : null;
    const l = 2 * sel + 1, r = 2 * sel + 2;
    return { i: sel, p, l: l < arr.length ? l : null, r: r < arr.length ? r : null };
  }, [sel, arr.length]);

  const fill = (i: number) => {
    if (!hi.has(i)) return "fill-white dark:fill-zinc-800 stroke-zinc-300 dark:stroke-zinc-600";
    if (kind === "swap") return "fill-amber-400 stroke-amber-600";
    if (kind === "compare") return "fill-blue-200 dark:fill-blue-500/40 stroke-[#2563EB]";
    if (kind === "remove") return "fill-red-300 stroke-red-600";
    return "fill-emerald-300 stroke-emerald-600";
  };

  return (
    <div className="space-y-4">
      <div className={card}>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div role="radiogroup" aria-label="Heap type" className="inline-flex rounded-lg border border-zinc-200 dark:border-white/10 overflow-hidden">
            {(["min", "max"] as const).map((m) => (
              <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => switchMode(m)}
                className={`px-4 py-2 text-[13px] font-bold ${mode === m ? "bg-brand-orange text-white" : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>
                {m === "min" ? "Min-heap" : "Max-heap"}
              </button>
            ))}
          </div>
          <span className="text-[13px] text-zinc-600 dark:text-zinc-400">Size {heap.length}/{MAX} · Root ({mode}) = <b className="text-zinc-900 dark:text-white">{heap[0] ?? "—"}</b> · Valid heap: <b className={isHeap(heap, mode) ? "text-emerald-600" : "text-red-600"}>{isHeap(heap, mode) ? "yes" : "no"}</b></span>
          <button type="button" className={`${btn} ml-auto`} onClick={reset}>Reset</button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="h-ins" className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">Insert value</label>
            <div className="flex gap-2 mt-1"><input id="h-ins" className={input} value={val} inputMode="decimal" onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === "Enter" && doInsert()} /><button type="button" className={primary} onClick={doInsert}>Insert</button></div>
          </div>
          <div>
            <span className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">Delete root</span>
            <button type="button" className={`${primary} w-full mt-1`} onClick={doExtract} disabled={!heap.length}>Extract {mode}</button>
          </div>
          <div>
            <label htmlFor="h-idx" className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">Heapify at index</label>
            <div className="flex gap-2 mt-1"><input id="h-idx" className={input} value={idx} inputMode="numeric" onChange={(e) => setIdx(e.target.value)} /><button type="button" className={btn} onClick={doHeapify}>Heapify</button></div>
          </div>
          <div>
            <label htmlFor="h-arr" className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">Build heap from array</label>
            <div className="flex gap-2 mt-1"><input id="h-arr" className={input} value={list} onChange={(e) => setList(e.target.value)} /><button type="button" className={btn} onClick={doBuild}>Build</button></div>
          </div>
        </div>
        {error && <p role="alert" className="mt-3 text-[13px] font-semibold text-red-600">{error}</p>}
      </div>

      <div className={card}>
        <PlayerControls index={player.index} total={player.steps.length} playing={player.playing} speed={player.speed}
          onToggle={player.toggle} onPrev={player.prev} onNext={player.next} onFirst={player.first} onEnd={player.end} onSpeed={player.setSpeed} onSeek={player.goTo} />
        <p aria-live="polite" className="mt-3 min-h-[44px] p-3 rounded-xl bg-zinc-50 dark:bg-white/5 text-[14px] text-zinc-800 dark:text-zinc-200">
          {step ? <><b className="uppercase text-[11px] tracking-wider text-brand-orange mr-2">{step.kind}</b>{step.msg}</> : "Run an operation to see each comparison and swap."}
        </p>

        <div className="mt-4 overflow-x-auto">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[560px]" role="img" aria-label={`Heap tree with ${arr.length} nodes`}>
            {arr.map((_, i) => {
              if (i === 0) return null;
              const a = pos(i), b = pos(Math.floor((i - 1) / 2));
              const active = hi.has(i) && hi.has(Math.floor((i - 1) / 2));
              return <line key={`e${i}`} x1={b.x} y1={b.y} x2={a.x} y2={a.y} className={active ? "stroke-brand-orange" : "stroke-zinc-300 dark:stroke-zinc-600"} strokeWidth={active ? 3 : 1.5} />;
            })}
            {arr.map((v, i) => {
              const p = pos(i);
              return (
                <g key={`n${i}`} style={{ transition: "all .3s" }}>
                  <circle cx={p.x} cy={p.y} r={R} strokeWidth={2} className={fill(i)} />
                  <text x={p.x} y={p.y + 4.5} textAnchor="middle" className="fill-zinc-900 dark:fill-white text-[13px] font-bold">{v}</text>
                  <text x={p.x} y={p.y + R + 13} textAnchor="middle" className="fill-zinc-400 text-[10px] font-mono">{i}</text>
                </g>
              );
            })}
            {!arr.length && <text x={W / 2} y={40} textAnchor="middle" className="fill-zinc-400 text-[14px]">Empty heap – insert a value or build from an array</text>}
          </svg>
        </div>

        <div className="mt-4 overflow-x-auto">
          <div className="flex gap-1 min-w-max" aria-label="Array representation">
            {arr.map((v, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className={`w-11 h-11 flex items-center justify-center rounded-lg border-2 text-[14px] font-bold transition-colors ${hi.has(i) ? (kind === "swap" ? "bg-amber-300 border-amber-600 text-zinc-900" : kind === "compare" ? "bg-blue-100 border-[#2563EB] text-zinc-900" : kind === "remove" ? "bg-red-200 border-red-600 text-zinc-900" : "bg-emerald-200 border-emerald-600 text-zinc-900") : "bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-600 text-zinc-800 dark:text-zinc-100"}`}>{v}</div>
                <span className="text-[10px] font-mono text-zinc-500 mt-1">[{i}]</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-[12px] text-zinc-600 dark:text-zinc-400">
          <span><i className="inline-block w-3 h-3 rounded-full bg-blue-200 border border-[#2563EB] mr-1 align-middle" />Compared</span>
          <span><i className="inline-block w-3 h-3 rounded-full bg-amber-400 mr-1 align-middle" />Swapped</span>
          <span><i className="inline-block w-3 h-3 rounded-full bg-emerald-300 mr-1 align-middle" />Settled</span>
          <span><i className="inline-block w-3 h-3 rounded-full bg-red-300 mr-1 align-middle" />Removed</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className={card}>
          <h3 className="text-[14px] font-bold text-zinc-900 dark:text-white mb-2">Parent–child index map</h3>
          {info ? (
            <ul className="text-[13px] font-mono space-y-1 text-zinc-700 dark:text-zinc-300">
              <li>i = {info.i} → value {arr[info.i]}</li>
              <li>parent ⌊(i−1)/2⌋ = {info.p ?? "— (root)"}{info.p !== null && ` → ${arr[info.p]}`}</li>
              <li>left 2i+1 = {2 * info.i + 1}{info.l !== null ? ` → ${arr[info.l]}` : " (none)"}</li>
              <li>right 2i+2 = {2 * info.i + 2}{info.r !== null ? ` → ${arr[info.r]}` : " (none)"}</li>
            </ul>
          ) : <p className="text-[13px] text-zinc-500">Heap is empty.</p>}
        </div>
        <div className={card}>
          <h3 className="text-[14px] font-bold text-zinc-900 dark:text-white mb-2">Operation history</h3>
          {history.length ? (
            <ol className="text-[13px] space-y-1 max-h-40 overflow-y-auto text-zinc-700 dark:text-zinc-300 list-decimal pl-5">
              {history.map((h, i) => <li key={i}>{h}</li>)}
            </ol>
          ) : <p className="text-[13px] text-zinc-500">No operations yet.</p>}
        </div>
      </div>
    </div>
  );
}
