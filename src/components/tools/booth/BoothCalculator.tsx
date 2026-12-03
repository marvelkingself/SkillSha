"use client";

import { useMemo, useState } from "react";
import { booth, range, toBin, validate } from "@/lib/tools/booth";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "mt-1.5 w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-[16px] font-mono focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const EXAMPLES: [number, number, number][] = [[7, 3, 4], [-5, 3, 4], [6, -4, 4], [-7, -6, 5], [13, -11, 6], [-8, -8, 4]];
const KIND = {
  init: "bg-zinc-100 text-zinc-700 dark:bg-white/10 dark:text-zinc-300",
  sub: "bg-red-500/10 text-red-700 dark:text-red-400",
  add: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  shift: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
};

export default function BoothCalculator() {
  const [m, setM] = useState("7");
  const [q, setQ] = useState("3");
  const [n, setN] = useState("4");
  const [shown, setShown] = useState<number>(Infinity); // rows revealed in step mode

  const parsed = { m: Number(m), q: Number(q), n: Number(n) };
  const blank = m.trim() === "" || q.trim() === "" || n.trim() === "";
  const err = blank ? "Enter the multiplicand, the multiplier and the bit width." : validate(parsed.m, parsed.q, parsed.n);
  const res = useMemo(() => (err ? null : booth(parsed.m, parsed.q, parsed.n)), [err, parsed.m, parsed.q, parsed.n]);
  const visible = res ? Math.min(shown, res.rows.length) : 0;
  const stepping = res && shown !== Infinity;
  const r = res ? range(parsed.n) : null;
  const minBits = (v: number) => { let b = 2; while (v < -(2 ** (b - 1)) || v > 2 ** (b - 1) - 1) b++; return b; };

  const load = (e: [number, number, number]) => { setM(String(e[0])); setQ(String(e[1])); setN(String(e[2])); setShown(Infinity); };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className={`${card} p-5 sm:p-7`}>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Multiplicand (M)
            <input inputMode="numeric" value={m} onChange={(e) => { setM(e.target.value); setShown(Infinity); }} className={inp} />
          </label>
          <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Multiplier (Q)
            <input inputMode="numeric" value={q} onChange={(e) => { setQ(e.target.value); setShown(Infinity); }} className={inp} />
          </label>
          <label className="block text-[13px] font-bold text-zinc-700 dark:text-zinc-300">Bit width (n)
            <select value={n} onChange={(e) => { setN(e.target.value); setShown(Infinity); }} className={inp}>
              {Array.from({ length: 15 }, (_, i) => i + 2).map((b) => <option key={b} value={b}>{b} bits ({-(2 ** (b - 1))} to {2 ** (b - 1) - 1})</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-bold text-zinc-500">Examples:</span>
          {EXAMPLES.map((e) => <button key={e.join()} type="button" onClick={() => load(e)} className="px-2.5 py-1 rounded-lg text-[12.5px] font-mono font-semibold border border-zinc-300 dark:border-white/15 hover:border-brand-orange">{e[0]} × {e[1]} ({e[2]}-bit)</button>)}
          <button type="button" onClick={() => { setM(""); setQ(""); setN("4"); setShown(Infinity); }} className="ml-auto px-3 py-1.5 rounded-lg text-[13px] font-bold text-zinc-500 hover:text-brand-orange">Reset</button>
        </div>
        {err && !blank && (
          <p role="alert" className="mt-4 text-[13.5px] font-semibold text-red-600">
            {err}
            {Number.isInteger(parsed.m) && Number.isInteger(parsed.q) && ` Use at least ${Math.max(minBits(parsed.m), minBits(parsed.q))} bits.`}
          </p>
        )}
      </div>

      {res && r && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {[["M (multiplicand)", res.M, `${parsed.m}`], ["−M (two's complement)", res.negM, `${-parsed.m}`], ["Q (multiplier)", toBin(parsed.q, res.n), `${parsed.q}`]].map(([k, b, d]) => (
              <div key={k} className={`${card} p-4`}>
                <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">{k}</div>
                <div className="mt-1 font-mono text-xl font-bold tracking-widest text-zinc-900 dark:text-white">{b}</div>
                <div className="text-[12.5px] text-zinc-500">decimal {d}</div>
              </div>
            ))}
          </div>
          {res.extended && (
            <p className="rounded-2xl border border-amber-400/50 bg-amber-500/10 p-4 text-[13.5px] text-amber-800 dark:text-amber-300">
              The multiplicand {parsed.m} is the most negative {res.n}-bit number, so −M ({-parsed.m}) cannot be written in {res.n} bits. A and M use one extra guard bit ({res.aw} bits) so the subtraction cannot overflow. This is the standard fix; the algorithm is otherwise unchanged.
            </p>
          )}

          <div className={`${card} p-4 sm:p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-[17px] font-bold text-zinc-900 dark:text-white">Register table</h2>
              <div className="flex flex-wrap gap-2">
                {!stepping ? (
                  <button type="button" onClick={() => setShown(1)} className="px-3.5 py-2 rounded-xl text-[13px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Step through</button>
                ) : (
                  <>
                    <button type="button" onClick={() => setShown(Math.max(1, visible - 1))} disabled={visible <= 1} className="px-3.5 py-2 rounded-xl text-[13px] font-bold border border-zinc-300 dark:border-white/15 disabled:opacity-40">◀ Back</button>
                    <button type="button" onClick={() => setShown(visible + 1)} disabled={visible >= res.rows.length} className="px-3.5 py-2 rounded-xl text-[13px] font-bold bg-brand-orange text-white disabled:opacity-40">Next step ▶</button>
                    <button type="button" onClick={() => setShown(Infinity)} className="px-3.5 py-2 rounded-xl text-[13px] font-bold border border-zinc-300 dark:border-white/15">Show all</button>
                  </>
                )}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[14px] font-mono">
                <thead>
                  <tr className="text-left text-[12px] uppercase tracking-wider text-zinc-500 font-sans">
                    <th className="py-2 px-3">Step</th><th className="py-2 px-3">A</th><th className="py-2 px-3">Q</th><th className="py-2 px-3">Q₋₁</th><th className="py-2 px-3 font-sans">Operation</th>
                  </tr>
                </thead>
                <tbody>
                  {res.rows.slice(0, visible).map((row, i) => {
                    const active = stepping && i === visible - 1;
                    return (
                      <tr key={i} className={`border-t border-zinc-100 dark:border-white/5 ${active ? "bg-brand-orange/10" : ""} ${row.kind === "shift" ? "" : "text-zinc-600 dark:text-zinc-400"}`}>
                        <td className="py-2 px-3 font-sans font-bold">{row.step}</td>
                        <td className="py-2 px-3 tracking-widest">{row.A}</td>
                        <td className="py-2 px-3 tracking-widest">{row.kind !== "init" && row.kind !== "shift" ? <span>{row.Q.slice(0, -1)}<b className="text-brand-orange">{row.Q.slice(-1)}</b></span> : row.Q}</td>
                        <td className="py-2 px-3">{row.q1}</td>
                        <td className="py-2 px-3 font-sans"><span className={`inline-block px-2 py-0.5 rounded-md text-[12.5px] font-semibold ${KIND[row.kind]}`}>{row.op}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {stepping && visible < res.rows.length && <p className="mt-3 text-[13px] text-zinc-500">Step {visible} of {res.rows.length}. Press “Next step” to continue.</p>}
          </div>

          {(!stepping || visible >= res.rows.length) && (
            <div className={`${card} p-5 sm:p-7`} aria-live="polite">
              <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr] items-center">
                <div>
                  <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Final product (A Q, {res.productBits.length} bits)</div>
                  <div className="mt-1 font-mono text-2xl font-bold tracking-widest text-zinc-900 dark:text-white break-all">{res.productBits}</div>
                </div>
                <div className="sm:text-right">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">Decimal</div>
                  <div className="text-3xl font-bold text-brand-orange">{res.product}</div>
                  <div className={`text-[13px] font-semibold ${res.product === res.expected ? "text-emerald-600" : "text-red-600"}`}>{res.product === res.expected ? `✓ matches ${parsed.m} × ${parsed.q} = ${res.expected}` : `Mismatch with ${res.expected}`}</div>
                </div>
              </div>
              <p className="mt-4 text-[13.5px] text-zinc-600 dark:text-zinc-400">
                The product is read from A followed by Q. Its leading bit is the sign bit: {res.productBits[0] === "1" ? `1, so the value is negative – ${parseInt(res.productBits, 2)} − 2^${res.productBits.length} = ${res.product}` : "0, so the value is positive"}. The product of two {res.n}-bit numbers always fits in {2 * res.n} bits, so no overflow is possible.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
