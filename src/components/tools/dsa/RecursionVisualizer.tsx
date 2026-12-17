"use client";

import { useMemo, useState } from "react";
import { ALGOS, NODE_LIMIT, replay, runAlgo, type AlgoId, type AlgoInput, type RecEvent, type RecTrace } from "./recursion";
import { useStepPlayer } from "./useStepPlayer";
import PlayerControls from "./PlayerControls";

const card = "rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/50 p-4 md:p-5";
const input = "px-3 py-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[14px] text-zinc-900 dark:text-white w-full";
const btn = "px-3 py-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200 hover:border-brand-orange/50 disabled:opacity-40";

const BW = 104, BH = 40, GX = 116, GY = 78, PAD = 20;
const short = (s: string, n = 16) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

function defaults(id: AlgoId) {
  const a = ALGOS.find((x) => x.id === id)!;
  return Object.fromEntries(a.inputs.map((i) => [i.key, i.def]));
}

/** Simple tidy layout: leaves get consecutive x, parents sit over the middle of their children. */
function layout(trace: RecTrace, collapsed: Set<number>) {
  const pos = new Map<number, { x: number; y: number }>();
  let leaf = 0, depth = 0;
  const walk = (id: number): number => {
    const n = trace.nodes[id];
    depth = Math.max(depth, n.depth);
    const kids = collapsed.has(id) ? [] : n.children;
    let x: number;
    if (!kids.length) x = leaf++;
    else { const xs = kids.map(walk); x = (xs[0] + xs[xs.length - 1]) / 2; }
    pos.set(id, { x, y: n.depth });
    return x;
  };
  if (trace.nodes.length) walk(0);
  return { pos, width: leaf, depth };
}

export default function RecursionVisualizer() {
  const [algo, setAlgo] = useState<AlgoId>("fibonacci");
  const [vals, setVals] = useState<Record<string, string>>(() => defaults("fibonacci"));
  const [trace, setTrace] = useState<RecTrace>(() => runAlgo("fibonacci", { n: 5 }));
  const [collapsed, setCollapsed] = useState<Set<number>>(new Set());
  const [history, setHistory] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const player = useStepPlayer<RecEvent>(trace.events);

  const def = ALGOS.find((a) => a.id === algo)!;
  const upto = player.steps.length ? player.index + 1 : 0;
  const { status, stack } = useMemo(() => replay(trace, upto), [trace, upto]);
  const ev = player.current;
  const lay = useMemo(() => layout(trace, collapsed), [trace, collapsed]);

  const W = Math.max(360, lay.width * GX + PAD * 2);
  const H = lay.depth * GY + BH + PAD * 2;
  const X = (x: number) => PAD + x * GX + GX / 2;
  const Y = (y: number) => PAD + y * GY;

  const hidden = useMemo(() => {
    const h = new Set<number>();
    const hide = (id: number) => { for (const c of trace.nodes[id].children) { h.add(c); hide(c); } };
    collapsed.forEach((id) => hide(id));
    return h;
  }, [collapsed, trace]);

  const changeAlgo = (id: AlgoId) => { setAlgo(id); setVals(defaults(id)); setError(""); };

  const run = () => {
    const parsed: AlgoInput = {};
    for (const i of def.inputs) {
      const raw = (vals[i.key] ?? "").trim();
      if (i.kind === "int") {
        const v = Number(raw);
        if (raw === "" || !Number.isInteger(v) || v < (i.min ?? -Infinity) || v > (i.max ?? Infinity)) return setError(`${i.label}: enter a whole number${i.min !== undefined ? ` between ${i.min} and ${i.max}` : ""}.`);
        parsed[i.key] = v;
      } else {
        const list = raw.split(/[\s,]+/).filter(Boolean).map(Number);
        if (!list.length || list.some((x) => !Number.isFinite(x))) return setError(`${i.label}: enter numbers separated by commas.`);
        if (list.length > (i.maxLen ?? 12)) return setError(`${i.label}: at most ${i.maxLen} numbers.`);
        parsed[i.key] = list;
      }
    }
    setError("");
    const t = runAlgo(algo, parsed);
    setTrace(t);
    setCollapsed(new Set());
    setSelected(null);
    player.load(t.events);
    const desc = def.inputs.map((i) => `${i.key}=${vals[i.key]}`).join(", ");
    setHistory((h) => [`${def.name} (${desc}) → ${t.result} · ${t.nodes.length} calls`, ...h].slice(0, 20));
  };

  const toggleCollapse = (id: number) => {
    if (!trace.nodes[id].children.length) return;
    setCollapsed((c) => { const n = new Set(c); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  };

  const sel = selected !== null ? trace.nodes[selected] : ev ? trace.nodes[ev.id] : null;
  const maxDepth = trace.nodes.reduce((m, n) => Math.max(m, n.depth + 1), 0);
  const baseCount = trace.nodes.filter((n) => n.base).length;

  return (
    <div className="space-y-4">
      <div className={card}>
        <div className="grid md:grid-cols-[220px_1fr_auto] gap-3 items-end">
          <div>
            <label htmlFor="rec-a" className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">Algorithm</label>
            <select id="rec-a" className={`${input} mt-1`} value={algo} onChange={(e) => changeAlgo(e.target.value as AlgoId)}>
              {ALGOS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {def.inputs.map((i) => (
              <div key={i.key} className={i.kind === "list" ? "sm:col-span-1" : ""}>
                <label htmlFor={`rec-${i.key}`} className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-400">{i.label}</label>
                <input id={`rec-${i.key}`} className={`${input} mt-1`} value={vals[i.key] ?? ""} onChange={(e) => setVals((v) => ({ ...v, [i.key]: e.target.value }))} onKeyDown={(e) => e.key === "Enter" && run()} />
              </div>
            ))}
          </div>
          <button type="button" onClick={run} className="px-5 py-2.5 rounded-lg bg-brand-orange text-white text-[14px] font-bold">Visualize</button>
        </div>
        {error && <p role="alert" className="mt-3 text-[13px] font-semibold text-red-600">{error}</p>}
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          <pre className="p-3 rounded-xl bg-zinc-900 text-zinc-100 text-[12.5px] overflow-x-auto leading-relaxed">{def.code}</pre>
          <div className="text-[13px] text-zinc-700 dark:text-zinc-300 space-y-1">
            <p><b>Result:</b> <span className="font-mono">{trace.result}</span></p>
            <p><b>Total calls:</b> {trace.nodes.length} · <b>Base cases:</b> {baseCount} · <b>Max stack depth:</b> {maxDepth}</p>
            <p><b>Complexity:</b> {def.complexity}</p>
            {trace.truncated && <p className="text-amber-600 font-semibold">Stopped at {NODE_LIMIT} calls to keep the tree readable. Use a smaller input.</p>}
          </div>
        </div>
      </div>

      <div className={card}>
        <PlayerControls index={player.index} total={player.steps.length} playing={player.playing} speed={player.speed}
          onToggle={player.toggle} onPrev={player.prev} onNext={player.next} onFirst={player.first} onEnd={player.end} onSpeed={player.setSpeed} onSeek={player.goTo} />
        <p aria-live="polite" className="mt-3 min-h-[44px] p-3 rounded-xl bg-zinc-50 dark:bg-white/5 text-[14px] text-zinc-800 dark:text-zinc-200">
          {ev ? (ev.type === "call"
            ? <><b className="uppercase text-[11px] tracking-wider text-brand-orange mr-2">call</b>Push <span className="font-mono">{trace.nodes[ev.id].label}</span> onto the stack (depth {trace.nodes[ev.id].depth}).</>
            : <><b className={`uppercase text-[11px] tracking-wider mr-2 ${trace.nodes[ev.id].base ? "text-emerald-600" : "text-violet-600"}`}>{trace.nodes[ev.id].base ? "base case return" : "return"}</b><span className="font-mono">{trace.nodes[ev.id].label}</span> returns <b className="font-mono">{trace.nodes[ev.id].ret}</b>{trace.nodes[ev.id].note ? ` (${trace.nodes[ev.id].note})` : ""} and is popped.</>)
            : "Press Play or Next to start."}
        </p>

        <div className="mt-4 grid lg:grid-cols-[1fr_220px] gap-4">
          <div className="overflow-auto max-h-[560px] rounded-xl border border-zinc-100 dark:border-white/5">
            <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Recursion tree">
              {trace.nodes.map((n) => {
                if (n.parent === null || hidden.has(n.id) || !status.has(n.id)) return null;
                const a = lay.pos.get(n.parent)!, b = lay.pos.get(n.id)!;
                return <line key={`e${n.id}`} x1={X(a.x)} y1={Y(a.y) + BH} x2={X(b.x)} y2={Y(b.y)} className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth={1.5} />;
              })}
              {trace.nodes.map((n) => {
                if (hidden.has(n.id)) return null;
                const st = status.get(n.id);
                const p = lay.pos.get(n.id)!;
                const current = ev?.id === n.id;
                const cls = !st ? "fill-transparent stroke-zinc-200 dark:stroke-zinc-700 [stroke-dasharray:4_3]"
                  : st === "active" ? "fill-blue-100 dark:fill-blue-500/30 stroke-[#2563EB]"
                  : n.base ? "fill-emerald-100 dark:fill-emerald-500/25 stroke-emerald-600" : "fill-violet-100 dark:fill-violet-500/25 stroke-violet-500";
                return (
                  <g key={n.id} onClick={() => { setSelected(n.id); toggleCollapse(n.id); }} className={n.children.length ? "cursor-pointer" : ""} opacity={st ? 1 : 0.35}>
                    <title>{`${n.label}${n.ret !== undefined && st === "done" ? ` = ${n.ret}` : ""}${n.children.length ? " (click to collapse/expand)" : ""}`}</title>
                    <rect x={X(p.x) - BW / 2} y={Y(p.y)} width={BW} height={BH} rx={8} strokeWidth={current ? 3 : 1.5} className={cls} />
                    <text x={X(p.x)} y={Y(p.y) + 16} textAnchor="middle" className="fill-zinc-900 dark:fill-white text-[11px] font-mono font-semibold">{short(n.label)}</text>
                    {st === "done" && <text x={X(p.x)} y={Y(p.y) + 31} textAnchor="middle" className="fill-zinc-600 dark:fill-zinc-300 text-[10.5px] font-mono">= {short(n.ret ?? "", 14)}</text>}
                    {collapsed.has(n.id) && <text x={X(p.x) + BW / 2 - 8} y={Y(p.y) + 12} textAnchor="middle" className="fill-brand-orange text-[12px] font-bold">+</text>}
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="space-y-3">
            <div>
              <h3 className="text-[13px] font-bold text-zinc-900 dark:text-white mb-2">Call stack (top first)</h3>
              <ol className="space-y-1 max-h-64 overflow-y-auto">
                {stack.length ? [...stack].reverse().map((id, k) => (
                  <li key={id} className={`px-2 py-1.5 rounded-md text-[12px] font-mono border ${k === 0 ? "bg-blue-50 dark:bg-blue-500/20 border-[#2563EB] text-zinc-900 dark:text-white" : "bg-zinc-50 dark:bg-white/5 border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300"}`}>{trace.nodes[id].label}</li>
                )) : <li className="text-[12px] text-zinc-500">Empty</li>}
              </ol>
            </div>
            {sel && (
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-white/5 text-[12px] text-zinc-700 dark:text-zinc-300 break-words">
                <p className="font-mono font-semibold text-zinc-900 dark:text-white">{sel.label}</p>
                <p>Depth {sel.depth} · {sel.children.length} child call{sel.children.length === 1 ? "" : "s"}{sel.base ? " · base case" : ""}</p>
                {status.get(sel.id) === "done" && <p>Returned: <span className="font-mono">{sel.ret}</span></p>}
                {sel.note && status.get(sel.id) === "done" && <p>{sel.note}</p>}
              </div>
            )}
            <div className="text-[11px] text-zinc-500 space-y-1">
              <p><i className="inline-block w-3 h-3 rounded bg-blue-100 border border-[#2563EB] mr-1 align-middle" />On the stack</p>
              <p><i className="inline-block w-3 h-3 rounded bg-emerald-100 border border-emerald-600 mr-1 align-middle" />Base case returned</p>
              <p><i className="inline-block w-3 h-3 rounded bg-violet-100 border border-violet-500 mr-1 align-middle" />Returned</p>
              <p>Click a node to collapse or expand its subtree.</p>
            </div>
          </div>
        </div>
        {trace.output.length > 0 && (
          <div className="mt-4">
            <h3 className="text-[13px] font-bold text-zinc-900 dark:text-white mb-1">Moves</h3>
            <p className="text-[12px] font-mono text-zinc-700 dark:text-zinc-300">{trace.output.join(" · ")}</p>
          </div>
        )}
      </div>

      <div className={card}>
        <div className="flex items-center mb-2"><h3 className="text-[14px] font-bold text-zinc-900 dark:text-white mr-auto">Run history</h3>{history.length > 0 && <button type="button" className={btn} onClick={() => setHistory([])}>Clear</button>}</div>
        {history.length ? <ol className="text-[13px] space-y-1 list-decimal pl-5 text-zinc-700 dark:text-zinc-300">{history.map((h, i) => <li key={i}>{h}</li>)}</ol> : <p className="text-[13px] text-zinc-500">Your runs will appear here.</p>}
      </div>
    </div>
  );
}
