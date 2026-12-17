"use client";

import { useMemo, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const inp = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";
const btn = "px-4 py-2 rounded-xl text-[14px] font-bold transition-colors";
const lbl = "block text-[13px] font-bold text-zinc-700 dark:text-zinc-300";
const money = (n: number) => "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const qtyFmt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 4 });

type Row = { id: number; qty: string; price: string; charges: string };
let nextId = 3;
const initRows = (): Row[] => [{ id: 1, qty: "", price: "", charges: "" }, { id: 2, qty: "", price: "", charges: "" }];
const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

export default function StockAverage() {
  const [symbol, setSymbol] = useState("");
  const [rows, setRows] = useState<Row[]>(initRows);
  const [showCharges, setShowCharges] = useState(false);
  const [cmp, setCmp] = useState("");
  const [target, setTarget] = useState("");
  const [buyAt, setBuyAt] = useState("");
  const [copied, setCopied] = useState(false);

  const upd = (id: number, k: keyof Row, v: string) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [k]: v.replace(/[^\d.]/g, "") } : r)));
  const add = () => setRows((rs) => [...rs, { id: nextId++, qty: "", price: "", charges: "" }]);
  const del = (id: number) => setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.id !== id) : rs));

  const res = useMemo(() => {
    const errors: string[] = [];
    let q = 0, cost = 0, chg = 0, used = 0;
    rows.forEach((r, i) => {
      const qq = num(r.qty), pp = num(r.price), cc = showCharges && r.charges.trim() !== "" ? Number(r.charges) : 0;
      if (r.qty.trim() === "" && r.price.trim() === "") return;
      if (!(qq > 0)) errors.push(`Row ${i + 1}: quantity must be greater than 0.`);
      else if (!(pp > 0)) errors.push(`Row ${i + 1}: price must be greater than 0.`);
      else if (!Number.isFinite(cc) || cc < 0) errors.push(`Row ${i + 1}: charges cannot be negative.`);
      else { q += qq; cost += qq * pp; chg += cc; used++; }
    });
    if (used === 0) return { errors, ok: null };
    const invest = cost + chg, avg = invest / q, avgEx = cost / q;
    const c = num(cmp);
    const pl = c > 0 ? { value: c * q, pl: c * q - invest, pct: ((c * q - invest) / invest) * 100 } : null;
    // Target-average solver: buy x shares at price P so that (Q·A + x·P)/(Q + x) = T  ⇒  x = Q(A − T)/(T − P)
    const T = num(target), P = num(buyAt);
    let solve: { ok: true; x: number; spend: number } | { ok: false; msg: string } | null = null;
    if (target.trim() !== "" || buyAt.trim() !== "") {
      if (!(T > 0) || !(P > 0)) solve = { ok: false, msg: "Enter both a target average and the price you would buy at (both above 0)." };
      else if (Math.abs(T - avg) < 1e-9) solve = { ok: false, msg: "Your average already equals the target – no purchase needed." };
      else if (Math.abs(T - P) < 1e-9) solve = { ok: false, msg: "Impossible: buying at exactly the target price can only approach the target, never reach it (needs infinite shares)." };
      else if (!((P < T && T < avg) || (avg < T && T < P))) solve = { ok: false, msg: T < avg ? `Impossible: to lower your average to ${money(T)} you must buy below ${money(T)}. Buying at ${money(P)} cannot get you there.` : `Impossible: to raise your average to ${money(T)} you must buy above ${money(T)}.` };
      else { const x = (q * (avg - T)) / (T - P); solve = { ok: true, x, spend: x * P }; }
    }
    return { errors, ok: { q, cost, chg, invest, avg, avgEx, pl, solve, used } };
  }, [rows, showCharges, cmp, target, buyAt]);

  const ok = res.ok;
  const name = symbol.trim() ? symbol.trim().toUpperCase() : "Stock";
  const summary = ok ? `${name}: ${qtyFmt(ok.q)} shares, total investment ${money(ok.invest)}, average buy price ${money(ok.avg)}${ok.pl ? `, current value ${money(ok.pl.value)}, P/L ${money(ok.pl.pl)} (${ok.pl.pct.toFixed(2)}%)` : ""}. Calculated on Skillsha – not investment advice.` : "";
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const reset = () => { setSymbol(""); setRows(initRows()); setShowCharges(false); setCmp(""); setTarget(""); setBuyAt(""); };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className={`${card} p-5 sm:p-6`}>
        <div className="flex flex-wrap gap-3 items-end mb-4">
          <label className={`${lbl} flex-1 min-w-[180px]`}>Stock symbol (optional)<input className={`${inp} mt-1.5`} value={symbol} maxLength={20} placeholder="e.g. INFY" onChange={(e) => setSymbol(e.target.value)} /></label>
          <label className="flex items-center gap-2 text-[13px] font-semibold pb-2"><input type="checkbox" checked={showCharges} onChange={(e) => setShowCharges(e.target.checked)} /> Include brokerage &amp; charges</label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[14px]">
            <thead><tr className="text-left text-[12px] uppercase text-zinc-500"><th className="py-2 pr-2">#</th><th className="py-2 pr-2">Quantity</th><th className="py-2 pr-2">Buy price (₹)</th>{showCharges && <th className="py-2 pr-2">Charges (₹)</th>}<th className="py-2 pr-2 text-right">Cost</th><th /></tr></thead>
            <tbody>
              {rows.map((r, i) => {
                const c = (num(r.qty) || 0) * (num(r.price) || 0) + (showCharges ? Number(r.charges) || 0 : 0);
                return (
                  <tr key={r.id}>
                    <td className="py-1.5 pr-2 text-zinc-500">{i + 1}</td>
                    <td className="py-1.5 pr-2"><input aria-label={`Quantity row ${i + 1}`} className={inp} inputMode="decimal" value={r.qty} onChange={(e) => upd(r.id, "qty", e.target.value)} /></td>
                    <td className="py-1.5 pr-2"><input aria-label={`Price row ${i + 1}`} className={inp} inputMode="decimal" value={r.price} onChange={(e) => upd(r.id, "price", e.target.value)} /></td>
                    {showCharges && <td className="py-1.5 pr-2"><input aria-label={`Charges row ${i + 1}`} className={inp} inputMode="decimal" value={r.charges} onChange={(e) => upd(r.id, "charges", e.target.value)} /></td>}
                    <td className="py-1.5 pr-2 text-right font-semibold whitespace-nowrap">{c > 0 ? money(c) : "—"}</td>
                    <td className="py-1.5"><button type="button" aria-label={`Remove row ${i + 1}`} onClick={() => del(r.id)} disabled={rows.length === 1} className="text-zinc-400 hover:text-red-600 disabled:opacity-30 px-2">✕</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <button type="button" onClick={add} className={`${btn} mt-3 border border-dashed border-brand-orange/50 text-brand-orange`}>+ Add purchase</button>
        {res.errors.length > 0 && <ul role="alert" className="mt-3 text-[13px] font-semibold text-red-600 space-y-0.5">{res.errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      </div>

      <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
        <div className={`${card} p-6 bg-gradient-to-br from-brand-orange/10 to-transparent`} aria-live="polite">
          <div className="text-[12px] font-bold uppercase tracking-wider text-zinc-500">{name} · weighted average buy price</div>
          <div className="text-5xl font-black mt-1">{ok ? money(ok.avg) : "—"}</div>
          {ok && (
            <div className="mt-5 grid grid-cols-2 gap-3 text-[14px]">
              <div><div className="text-[11px] font-bold uppercase text-zinc-500">Total quantity</div><b>{qtyFmt(ok.q)}</b></div>
              <div><div className="text-[11px] font-bold uppercase text-zinc-500">Total investment</div><b>{money(ok.invest)}</b></div>
              {showCharges && ok.chg > 0 && <><div><div className="text-[11px] font-bold uppercase text-zinc-500">Charges included</div><b>{money(ok.chg)}</b></div><div><div className="text-[11px] font-bold uppercase text-zinc-500">Average before charges</div><b>{money(ok.avgEx)}</b></div></>}
            </div>
          )}
          {!ok && <p className="mt-3 text-[14px] text-zinc-500">Enter at least one purchase with quantity and price.</p>}
        </div>

        <div className={`${card} p-5 sm:p-6 space-y-3`}>
          <label className={lbl}>Current market price (₹, enter manually)<input className={`${inp} mt-1.5`} inputMode="decimal" value={cmp} onChange={(e) => setCmp(e.target.value.replace(/[^\d.]/g, ""))} /></label>
          {ok?.pl ? (
            <div className={`rounded-2xl p-4 ${ok.pl.pl >= 0 ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300" : "bg-red-500/10 text-red-700 dark:text-red-300"}`}>
              <div className="text-[12px] font-bold uppercase">{ok.pl.pl >= 0 ? "Unrealised profit" : "Unrealised loss"}</div>
              <div className="text-2xl font-black">{ok.pl.pl < 0 ? "−" : "+"}{money(Math.abs(ok.pl.pl))} ({ok.pl.pct >= 0 ? "+" : ""}{ok.pl.pct.toFixed(2)}%)</div>
              <div className="text-[13px] mt-1">Current value {money(ok.pl.value)}</div>
            </div>
          ) : <p className="text-[13px] text-zinc-500">No live prices are fetched – type the price you see in your broker app.</p>}
        </div>
      </div>

      <div className={`${card} p-5 sm:p-6`}>
        <h2 className="text-[17px] font-bold">Target average solver</h2>
        <p className="text-[13px] text-zinc-500 mb-3">How many more shares must I buy at a given price to reach a target average?</p>
        <div className="grid sm:grid-cols-2 gap-3">
          <label className={lbl}>Target average (₹)<input className={`${inp} mt-1.5`} inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value.replace(/[^\d.]/g, ""))} /></label>
          <label className={lbl}>I can buy at (₹)<input className={`${inp} mt-1.5`} inputMode="decimal" value={buyAt} onChange={(e) => setBuyAt(e.target.value.replace(/[^\d.]/g, ""))} /></label>
        </div>
        {ok?.solve && (ok.solve.ok ? (
          <div className="mt-3 rounded-2xl border border-brand-orange/30 bg-brand-orange/5 p-4 text-[14px]">
            Buy <b>{qtyFmt(ok.solve.x)}</b> shares (≈ <b>{Math.ceil(ok.solve.x - 1e-9).toLocaleString("en-IN")}</b> whole shares) costing about <b>{money(ok.solve.spend)}</b>. New total: {qtyFmt(ok.q + ok.solve.x)} shares at {money(Number(target))}. Charges on the new purchase are not included.
          </div>
        ) : <p role="alert" className="mt-3 text-[14px] font-semibold text-amber-700 dark:text-amber-400">{ok.solve.msg}</p>)}
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <button type="button" onClick={copy} disabled={!ok} className={`${btn} bg-brand-orange text-white disabled:opacity-50`}>{copied ? "Copied!" : "Copy summary"}</button>
        <button type="button" onClick={reset} className={`${btn} border border-zinc-300 dark:border-white/15`}>Reset</button>
        <span className="text-[12px] text-zinc-500">For calculation only – not investment advice.</span>
      </div>
    </div>
  );
}
