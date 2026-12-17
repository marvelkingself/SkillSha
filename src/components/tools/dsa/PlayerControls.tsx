"use client";

type Props = {
  index: number;
  total: number;
  playing: boolean;
  speed: number;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  onFirst: () => void;
  onEnd: () => void;
  onSpeed: (s: number) => void;
  onSeek: (i: number) => void;
};

const btn = "px-3 py-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-[13px] font-semibold text-zinc-700 dark:text-zinc-200 hover:border-brand-orange/50 disabled:opacity-40";

/** Shared transport controls for the DSA visualizers. */
export default function PlayerControls(p: Props) {
  const none = p.total === 0;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={btn} onClick={p.onFirst} disabled={none || p.index === 0} aria-label="First step">⏮</button>
      <button type="button" className={btn} onClick={p.onPrev} disabled={none || p.index === 0} aria-label="Previous step">◀ Prev</button>
      <button type="button" onClick={p.onToggle} disabled={p.total < 2}
        className="px-4 py-2 rounded-lg bg-brand-orange text-white text-[13px] font-bold disabled:opacity-40 min-w-[84px]" aria-label={p.playing ? "Pause" : "Play"}>
        {p.playing ? "❚❚ Pause" : "▶ Play"}
      </button>
      <button type="button" className={btn} onClick={p.onNext} disabled={none || p.index >= p.total - 1} aria-label="Next step">Next ▶</button>
      <button type="button" className={btn} onClick={p.onEnd} disabled={none || p.index >= p.total - 1} aria-label="Last step">⏭</button>
      <label className="flex items-center gap-2 text-[12px] font-semibold text-zinc-600 dark:text-zinc-400 ml-1">
        Speed
        <select value={p.speed} onChange={(e) => p.onSpeed(Number(e.target.value))} className="px-2 py-1.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">
          {[0.5, 1, 2, 4].map((s) => <option key={s} value={s}>{s}×</option>)}
        </select>
      </label>
      <div className="flex items-center gap-2 grow min-w-[160px]">
        <input type="range" min={0} max={Math.max(0, p.total - 1)} value={p.index} onChange={(e) => p.onSeek(Number(e.target.value))} disabled={p.total < 2} className="grow accent-[#2563EB]" aria-label="Seek step" />
        <span className="text-[12px] font-mono text-zinc-500 whitespace-nowrap">{none ? "0 / 0" : `${p.index + 1} / ${p.total}`}</span>
      </div>
    </div>
  );
}
