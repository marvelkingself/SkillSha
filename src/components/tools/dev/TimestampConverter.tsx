"use client";

import { useEffect, useMemo, useState } from "react";

const MAX_MS = 8.64e15;
const FALLBACK_ZONES = [
  "UTC", "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore", "Asia/Tokyo", "Asia/Shanghai", "Asia/Karachi", "Asia/Dhaka",
  "Asia/Kathmandu", "Europe/London", "Europe/Berlin", "Europe/Paris", "Europe/Moscow", "America/New_York",
  "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Sao_Paulo", "Australia/Sydney", "Pacific/Auckland", "Africa/Johannesburg",
];

type Unit = "auto" | "s" | "ms";

function getZones(): string[] {
  try {
    const fn = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf;
    if (fn) {
      const list = fn("timeZone");
      if (list.length) return list.includes("UTC") ? list : ["UTC", ...list];
    }
  } catch { /* ignore */ }
  return FALLBACK_ZONES;
}

/** Offset (ms) of `zone` from UTC at instant `ms`, derived from Intl – no hardcoded offsets. */
function zoneOffset(ms: number, zone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", era: "short",
  });
  const p: Record<string, string> = {};
  for (const x of dtf.formatToParts(new Date(ms))) p[x.type] = x.value;
  let y = Number(p.year);
  if (p.era && /^B/i.test(p.era)) y = 1 - y;
  const d = new Date(0);
  d.setUTCFullYear(y, Number(p.month) - 1, Number(p.day));
  d.setUTCHours(Number(p.hour), Number(p.minute), Number(p.second), 0);
  return d.getTime() - Math.floor(ms / 1000) * 1000;
}

/** Interpret wall-clock fields in `zone` and return epoch ms. */
function wallToEpoch(local: string, zone: string): number | null {
  const m = local.match(/^(\d{4,6})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/);
  if (!m) return null;
  const d = new Date(0);
  d.setUTCFullYear(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  d.setUTCHours(Number(m[4]), Number(m[5]), Number(m[6] ?? 0), Number((m[7] ?? "0").padEnd(3, "0")));
  const guess = d.getTime();
  if (Number.isNaN(guess)) return null;
  let t = guess - zoneOffset(guess, zone);
  t = guess - zoneOffset(t, zone);
  return t;
}

function fmt(ms: number, zone: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: zone, weekday: "short", year: "numeric", month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true, timeZoneName: "short",
  }).format(new Date(ms));
}

function isoInZone(ms: number, zone: string) {
  const off = zoneOffset(ms, zone);
  const wall = new Date(ms + off).toISOString().replace("Z", "");
  const sign = off >= 0 ? "+" : "-";
  const a = Math.abs(off) / 60000;
  return `${wall}${sign}${String(Math.floor(a / 60)).padStart(2, "0")}:${String(a % 60).padStart(2, "0")}`;
}

function relative(ms: number, now: number) {
  const diff = (ms - now) / 1000;
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]];
  for (const [u, s] of units) if (Math.abs(diff) >= s || u === "second") return rtf.format(Math.round(diff / s), u);
  return "";
}

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" onClick={() => { navigator.clipboard?.writeText(text).then(() => { setOk(true); setTimeout(() => setOk(false), 1200); }); }}
      className="shrink-0 text-[12px] font-bold px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-white/10 hover:border-brand-orange hover:text-brand-orange" aria-label={`Copy ${text}`}>
      {ok ? "Copied" : "Copy"}
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 border-b border-zinc-100 dark:border-white/5 last:border-0">
      <div className="min-w-0">
        <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">{label}</div>
        <div className="font-mono text-[14px] text-zinc-900 dark:text-white break-all">{value}</div>
      </div>
      <CopyBtn text={value} />
    </div>
  );
}

const input = "w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-3 py-2.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

export default function TimestampConverter() {
  const [now, setNow] = useState<number | null>(null);
  const [zones, setZones] = useState<string[]>(FALLBACK_ZONES);
  const [localZone, setLocalZone] = useState("UTC");
  const [raw, setRaw] = useState("");
  const [unit, setUnit] = useState<Unit>("auto");
  const [zone, setZone] = useState("America/New_York");
  const [dt, setDt] = useState("");
  const [dtZone, setDtZone] = useState("Asia/Kolkata");

  useEffect(() => {
    setZones(getZones());
    setLocalZone(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
    const t = Date.now();
    setNow(t);
    setRaw(String(Math.floor(t / 1000)));
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const parsed = useMemo(() => {
    const s = raw.trim();
    if (!s) return { err: "Enter a Unix timestamp." };
    if (!/^-?\d+(\.\d+)?$/.test(s)) return { err: "Only digits (optionally a leading minus sign or decimal) are allowed." };
    const n = Number(s);
    const digits = s.replace(/^-/, "").split(".")[0].length;
    const u: "s" | "ms" = unit !== "auto" ? unit : digits >= 12 ? "ms" : "s";
    const ms = u === "s" ? n * 1000 : n;
    if (!Number.isFinite(ms) || Math.abs(ms) > MAX_MS) return { err: "Out of range: JavaScript dates support ±8.64 × 10¹⁵ ms (about ±275,760 years from 1970)." };
    const note = unit === "auto" ? `Detected ${u === "s" ? "seconds" : "milliseconds"} (${digits} digit${digits === 1 ? "" : "s"}).` : `Interpreted as ${u === "s" ? "seconds" : "milliseconds"}.`;
    return { ms: Math.trunc(ms), u, note };
  }, [raw, unit]);

  const back = useMemo(() => {
    if (!dt) return null;
    const ms = wallToEpoch(dt, dtZone);
    if (ms === null || Math.abs(ms) > MAX_MS) return { err: "Invalid date/time." };
    const check = new Date(ms + zoneOffset(ms, dtZone)).toISOString().slice(0, 16);
    const gap = check !== dt.slice(0, 16);
    return { ms, gap };
  }, [dt, dtZone]);

  const reset = () => {
    const t = Date.now();
    setRaw(String(Math.floor(t / 1000))); setUnit("auto"); setZone("America/New_York"); setDt(""); setDtZone("Asia/Kolkata");
  };

  const zoneSelect = (v: string, set: (z: string) => void, id: string) => (
    <select id={id} value={v} onChange={(e) => set(e.target.value)} className={input}>
      {zones.map((z) => <option key={z} value={z}>{z}</option>)}
    </select>
  );

  return (
    <div className="space-y-6">
      {/* Live clock */}
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="sm:col-span-1 p-4 rounded-2xl bg-zinc-900 text-white">
          <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Current Unix time (s)</div>
          <div className="mt-1 flex items-center justify-between gap-2"><span className="font-mono text-2xl">{now === null ? "…" : Math.floor(now / 1000)}</span>{now !== null && <CopyBtn text={String(Math.floor(now / 1000))} />}</div>
        </div>
        <div className="p-4 rounded-2xl bg-zinc-900 text-white">
          <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Current time (ms)</div>
          <div className="mt-1 flex items-center justify-between gap-2"><span className="font-mono text-xl">{now === null ? "…" : now}</span>{now !== null && <CopyBtn text={String(now)} />}</div>
        </div>
        <div className="p-4 rounded-2xl border border-brand-orange/30 bg-brand-orange/[0.05]">
          <div className="text-[11px] font-bold uppercase tracking-wider text-brand-orange">Now in IST</div>
          <div className="mt-1 font-mono text-[14px] text-zinc-900 dark:text-white">{now === null ? "…" : fmt(now, "Asia/Kolkata")}</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Epoch -> date */}
        <section className="p-5 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/50" aria-labelledby="e2d">
          <h2 id="e2d" className="text-lg font-bold text-zinc-900 dark:text-white mb-3">Epoch → Date</h2>
          <label htmlFor="ts-in" className="text-[13px] font-semibold text-zinc-600 dark:text-zinc-400">Unix timestamp</label>
          <input id="ts-in" inputMode="numeric" value={raw} onChange={(e) => setRaw(e.target.value)} className={`${input} font-mono mt-1`} placeholder="1700000000" />
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Timestamp unit">
            {(["auto", "s", "ms"] as Unit[]).map((u) => (
              <button key={u} type="button" role="radio" aria-checked={unit === u} onClick={() => setUnit(u)}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-bold border ${unit === u ? "bg-brand-orange text-white border-brand-orange" : "border-zinc-200 dark:border-white/10"}`}>
                {u === "auto" ? "Auto-detect" : u === "s" ? "Seconds" : "Milliseconds"}
              </button>
            ))}
          </div>
          <div className="mt-3">
            <label htmlFor="ts-zone" className="text-[13px] font-semibold text-zinc-600 dark:text-zinc-400">Custom time zone</label>
            <div className="mt-1">{zoneSelect(zone, setZone, "ts-zone")}</div>
          </div>
          {"err" in parsed ? (
            <p role="alert" className="mt-4 p-3 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-[14px] font-semibold">{parsed.err}</p>
          ) : (
            <div className="mt-4" aria-live="polite">
              <p className="text-[12px] text-zinc-500 mb-1">{parsed.note}</p>
              <Row label="IST (Asia/Kolkata)" value={fmt(parsed.ms, "Asia/Kolkata")} />
              <Row label="UTC" value={fmt(parsed.ms, "UTC")} />
              <Row label={`Local (${localZone})`} value={fmt(parsed.ms, localZone)} />
              <Row label={zone} value={fmt(parsed.ms, zone)} />
              <Row label="ISO 8601 (UTC)" value={new Date(parsed.ms).toISOString()} />
              <Row label="ISO 8601 (IST)" value={isoInZone(parsed.ms, "Asia/Kolkata")} />
              <Row label="Relative" value={now === null ? "…" : relative(parsed.ms, now)} />
              <Row label="Seconds / Milliseconds" value={`${Math.floor(parsed.ms / 1000)} / ${parsed.ms}`} />
            </div>
          )}
        </section>

        {/* Date -> epoch */}
        <section className="p-5 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/50" aria-labelledby="d2e">
          <h2 id="d2e" className="text-lg font-bold text-zinc-900 dark:text-white mb-3">Date → Epoch</h2>
          <label htmlFor="dt-in" className="text-[13px] font-semibold text-zinc-600 dark:text-zinc-400">Date and time</label>
          <input id="dt-in" type="datetime-local" step="1" value={dt} onChange={(e) => setDt(e.target.value)} className={`${input} mt-1`} />
          <div className="mt-3">
            <label htmlFor="dt-zone" className="text-[13px] font-semibold text-zinc-600 dark:text-zinc-400">Interpret this time in</label>
            <div className="mt-1">{zoneSelect(dtZone, setDtZone, "dt-zone")}</div>
            <div className="mt-2 flex gap-2">
              {["Asia/Kolkata", "UTC", localZone].map((z) => (
                <button key={z} type="button" onClick={() => setDtZone(z)} className="text-[12px] font-bold px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-white/10 hover:text-brand-orange">{z === "Asia/Kolkata" ? "IST" : z === "UTC" ? "UTC" : "Local"}</button>
              ))}
            </div>
          </div>
          {!back ? (
            <p className="mt-4 text-[14px] text-zinc-500">Pick a date and time to get its Unix timestamp.</p>
          ) : "err" in back ? (
            <p role="alert" className="mt-4 p-3 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 text-[14px] font-semibold">{back.err}</p>
          ) : (
            <div className="mt-4" aria-live="polite">
              {back.gap && <p className="text-[12px] text-amber-600 mb-1">This wall-clock time does not exist in {dtZone} (DST gap); the nearest valid instant is shown.</p>}
              <Row label="Unix seconds" value={String(Math.floor(back.ms! / 1000))} />
              <Row label="Unix milliseconds" value={String(back.ms)} />
              <Row label="UTC" value={fmt(back.ms!, "UTC")} />
              <Row label="IST" value={fmt(back.ms!, "Asia/Kolkata")} />
              <Row label="ISO 8601" value={new Date(back.ms!).toISOString()} />
            </div>
          )}
          <button type="button" onClick={reset} className="mt-6 w-full py-2.5 rounded-xl border border-zinc-200 dark:border-white/10 font-bold text-[14px] hover:border-brand-orange hover:text-brand-orange">Reset all</button>
        </section>
      </div>
    </div>
  );
}
