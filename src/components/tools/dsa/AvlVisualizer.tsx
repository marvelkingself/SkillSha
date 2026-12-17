"use client";

import { useMemo, useState } from "react";
import { avlDelete, avlInsert, avlSearch, height, inorder, layoutAvl, postorder, preorder, type AvlNode, type AvlStep } from "./avl";
import { useStepPlayer } from "./useStepPlayer";
import PlayerControls from "./PlayerControls";

const MAX_NODES = 40;
const card = "rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/50 p-4 md:p-5";
const input = "px-3 py-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[14px] text-zinc-900 dark:text-white w-full";
const btn = "px-3 py-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200 hover:border-brand-orange/50 disabled:opacity-40";
const primary = "px-3 py-2 rounded-lg bg-brand-orange text-white text-[13px] font-bold disabled:opacity-40";

function seed(keys: number[]) {
  let t: AvlNode | null = null;
  for (const k of keys) t = avlInsert(t, k).tree;
  return t;
}

export default function AvlVisualizer() {
  const [tree, setTree] = useState<AvlNode | null>(() => seed([30, 20, 40, 10, 25]));
  const [val, setVal] = useState("5");
  const [bulk, setBulk] = useState("10, 20, 30, 40, 50, 25");
  const [history, setHistory] = useState<string[]>(["Started with keys 30, 20, 40, 10, 25"]);
  const [error, setError] = useState("");
  const [trav, setTrav] = useState<"in" | "pre" | "post">("in");
  const player = useStepPlayer<AvlStep>();

  const step = player.current;
  const shown = step ? step.tree : tree;
  const hl = new Set(step?.hl ?? []);
  const lay = useMemo(() => layoutAvl(shown), [shown]);
  const count = inorder(tree).length;

  const GX = 52, GY = 76, PAD = 34;
  const W = Math.max(320, lay.width * GX + PAD * 2);
  const H = Math.max(120, lay.depth * GY + PAD * 2 + 20);
  const X = (x: number) => PAD + x * GX + GX / 2;
  const Y = (y: number) => PAD + y * GY;

  const getNum = () => {
    const v = Number(val);
    if (val.trim() === "" || !Number.isInteger(v) || Math.abs(v) > 9999) { setError("Enter a whole number between −9999 and 9999."); return null; }
    setError("");
    return v;
  };
  const doInsert = () => {
    const v = getNum(); if (v === null) return;
    if (count >= MAX_NODES) return setError(`This visualizer holds up to ${MAX_NODES} nodes.`);
    const r = avlInsert(tree, v);
    setTree(r.tree); player.load(r.steps);
    const rots = r.steps.filter((s) => s.kind === "imbalance").map((s) => s.rotation).join(", ");
    setHistory((h) => [`Insert ${v}${rots ? ` – rotation ${rots}` : ""}`, ...h].slice(0, 40));
  };
  const doDelete = () => {
    const v = getNum(); if (v === null) return;
    const r = avlDelete(tree, v);
    setTree(r.tree); player.load(r.steps);
    const rots = r.steps.filter((s) => s.kind === "imbalance").map((s) => s.rotation).join(", ");
    setHistory((h) => [`Delete ${v}${r.steps[0].kind === "notfound" ? " – not found" : ""}${rots ? ` – rotation ${rots}` : ""}`, ...h].slice(0, 40));
  };
  const doSearch = () => {
    const v = getNum(); if (v === null) return;
    const r = avlSearch(tree, v);
    player.load(r.steps);
    setHistory((h) => [`Search ${v} – ${r.steps[r.steps.length - 1].kind === "found" ? "found" : "not found"}`, ...h].slice(0, 40));
  };
  const doBulk = () => {
    const keys = bulk.split(/[\s,]+/).filter(Boolean).map(Number).filter(Number.isInteger);
    if (!keys.length) return setError("Enter whole numbers separated by commas.");
    setError("");
    let t = tree;
    const all: AvlStep[] = [];
    for (const k of keys) {
      if (inorder(t).length >= MAX_NODES) break;
      const r = avlInsert(t, k); t = r.tree; all.push(...r.steps);
    }
    setTree(t); player.load(all);
    setHistory((h) => [`Insert all: ${keys.join(", ")}`, ...h].slice(0, 40));
  };
  const reset = () => { player.reset(); setTree(null); setHistory([]); setError(""); };

  const travList = trav === "in" ? inorder(tree) : trav === "pre" ? preorder(tree) : postorder(tree);

  const nodeCls = (key: number, bf: number) => {
    if (hl.has(key)) {
      if (step?.kind === "imbalance") return "fill-red-200 stroke-red-600";
      if (step?.kind === "rotate") return "fill-amber-300 stroke-amber-600";
      if (step?.kind === "insert" || step?.kind === "found") return "fill-emerald-200 stroke-emerald-600";
      if (step?.kind === "delete") return "fill-red-200 stroke-red-500";
      return "fill-blue-100 dark:fill-blue-500/40 stroke-[#2563EB]";
    }
    if (Math.abs(bf) > 1) return "fill-red-100 stroke-red-500";
    return "fill-white dark:fill-zinc-800 stroke-zinc-300 dark:stroke-zinc-600";
  };

  return (
    <div className="space-y-4">
      <div className={card}>
        <div className="grid md:grid-cols-[1fr_auto] gap-3 items-end">
          <div>
            <label htmlFor="avl-v" className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">Key</label>
            <div className="flex flex-wrap gap-2 mt-1">
              <input id="avl-v" className={`${input} max-w-[140px]`} value={val} inputMode="numeric" onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === "Enter" && doInsert()} />
              <button type="button" className={primary} onClick={doInsert}>Insert</button>
              <button type="button" className={btn} onClick={doDelete} disabled={!tree}>Delete</button>
              <button type="button" className={btn} onClick={doSearch} disabled={!tree}>Search</button>
            </div>
          </div>
          <button type="button" className={btn} onClick={reset}>Reset tree</button>
        </div>
        <div className="mt-3">
          <label htmlFor="avl-b" className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">Insert a sequence (try 10, 20, 30 for an RR rotation)</label>
          <div className="flex gap-2 mt-1"><input id="avl-b" className={input} value={bulk} onChange={(e) => setBulk(e.target.value)} /><button type="button" className={btn} onClick={doBulk}>Insert all</button></div>
        </div>
        {error && <p role="alert" className="mt-3 text-[13px] font-semibold text-red-600">{error}</p>}
        <p className="mt-3 text-[13px] text-zinc-600 dark:text-zinc-400">Nodes {count}/{MAX_NODES} · Tree height {height(tree)} · Root {tree?.key ?? "—"}</p>
      </div>

      <div className={card}>
        <PlayerControls index={player.index} total={player.steps.length} playing={player.playing} speed={player.speed}
          onToggle={player.toggle} onPrev={player.prev} onNext={player.next} onFirst={player.first} onEnd={player.end} onSpeed={player.setSpeed} onSeek={player.goTo} />
        <p aria-live="polite" className="mt-3 min-h-[44px] p-3 rounded-xl bg-zinc-50 dark:bg-white/5 text-[14px] text-zinc-800 dark:text-zinc-200">
          {step ? <>{step.rotation && <span className="inline-block mr-2 px-2 py-0.5 rounded bg-amber-400 text-zinc-900 text-[11px] font-bold">{step.rotation}</span>}<b className="uppercase text-[11px] tracking-wider text-brand-orange mr-2">{step.kind}</b>{step.msg}</> : "Insert, delete or search to step through the algorithm."}
        </p>
        <div className="mt-4 overflow-x-auto">
          <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="mx-auto max-w-none" role="img" aria-label="AVL tree">
            {lay.nodes.map((n) => n.px !== undefined && n.py !== undefined && (
              <line key={`e${n.id}`} x1={X(n.px)} y1={Y(n.py)} x2={X(n.x)} y2={Y(n.y)} className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth={1.5} />
            ))}
            {lay.nodes.map((n) => (
              <g key={n.id}>
                <circle cx={X(n.x)} cy={Y(n.y)} r={19} strokeWidth={2} className={nodeCls(n.key, n.bf)} />
                <text x={X(n.x)} y={Y(n.y) + 4.5} textAnchor="middle" className="fill-zinc-900 dark:fill-white text-[13px] font-bold">{n.key}</text>
                <text x={X(n.x)} y={Y(n.y) + 33} textAnchor="middle" className={`text-[10px] font-mono ${Math.abs(n.bf) > 1 ? "fill-red-600 font-bold" : "fill-zinc-500"}`}>h{n.h} · bf{n.bf > 0 ? "+" : ""}{n.bf}</text>
              </g>
            ))}
            {!lay.nodes.length && <text x={W / 2} y={60} textAnchor="middle" className="fill-zinc-400 text-[14px]">Empty tree</text>}
          </svg>
        </div>
        <p className="mt-2 text-[12px] text-zinc-500">Under each node: h = stored height, bf = balance factor (left height − right height). Red means |bf| &gt; 1. Heights of ancestors update on the way back up, just like in real code.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className={card}>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="text-[14px] font-bold text-zinc-900 dark:text-white mr-auto">Traversal</h3>
            {(["in", "pre", "post"] as const).map((t) => (
              <button key={t} type="button" onClick={() => setTrav(t)} aria-pressed={trav === t} className={`px-2.5 py-1 rounded-md text-[12px] font-bold ${trav === t ? "bg-brand-orange text-white" : "bg-zinc-100 dark:bg-white/10 text-zinc-700 dark:text-zinc-300"}`}>{t}-order</button>
            ))}
          </div>
          <p className="font-mono text-[13px] text-zinc-800 dark:text-zinc-200 break-words">{travList.length ? travList.join(" → ") : "—"}</p>
          {trav === "in" && <p className="mt-2 text-[12px] text-zinc-500">In-order of a BST is always sorted.</p>}
        </div>
        <div className={card}>
          <h3 className="text-[14px] font-bold text-zinc-900 dark:text-white mb-2">Operation history</h3>
          {history.length ? <ol className="text-[13px] space-y-1 max-h-40 overflow-y-auto list-decimal pl-5 text-zinc-700 dark:text-zinc-300">{history.map((h, i) => <li key={i}>{h}</li>)}</ol> : <p className="text-[13px] text-zinc-500">No operations yet.</p>}
        </div>
      </div>
    </div>
  );
}
