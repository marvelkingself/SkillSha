"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const btn = "px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors disabled:opacity-50";
const ghost = `${btn} border border-zinc-300 dark:border-white/15`;
const ACCEPT = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 15 * 1024 * 1024;

/** Tesseract traineddata codes (all officially published by the tesseract-ocr project). */
const LANGS: [string, string][] = [
  ["eng", "English"], ["hin", "Hindi"], ["eng+hin", "English + Hindi"], ["mar", "Marathi"], ["ben", "Bengali"], ["tam", "Tamil"], ["tel", "Telugu"],
  ["guj", "Gujarati"], ["kan", "Kannada"], ["mal", "Malayalam"], ["pan", "Punjabi (Gurmukhi)"], ["ori", "Odia"], ["urd", "Urdu"], ["san", "Sanskrit"], ["nep", "Nepali"],
  ["fra", "French"], ["deu", "German"], ["spa", "Spanish"], ["ara", "Arabic"],
];

type Crop = { x: number; y: number; w: number; h: number };
type Item = {
  id: number; name: string; src: string; crop: Crop | null;
  status: "ready" | "working" | "done" | "error"; progress: number; text: string; confidence: number | null; error: string;
};
let uid = 1;

function loadImg(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("Could not read this image.")); i.src = src; });
}
function canvasToUrl(c: HTMLCanvasElement) {
  return new Promise<string>((res, rej) => c.toBlob((b) => (b ? res(URL.createObjectURL(b)) : rej(new Error("Canvas export failed"))), "image/png"));
}

export default function ImageToText() {
  const [items, setItems] = useState<Item[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [lang, setLang] = useState("eng");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [cropMode, setCropMode] = useState(false);
  const [drag, setDrag] = useState<{ sx: number; sy: number; c: Crop } | null>(null);
  const [copied, setCopied] = useState(false);
  const [over, setOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const urls = useRef<Set<string>>(new Set());

  const active = items.find((i) => i.id === activeId) ?? null;
  const patch = (id: number, p: Partial<Item>) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, ...p } : x)));

  const addFiles = useCallback((files: File[]) => {
    const bad: string[] = [];
    const next: Item[] = [];
    for (const f of files) {
      if (!ACCEPT.includes(f.type)) { bad.push(`${f.name || "pasted image"}: only JPG, JPEG, PNG and WebP are supported.`); continue; }
      if (f.size > MAX_BYTES) { bad.push(`${f.name}: larger than 15 MB.`); continue; }
      const src = URL.createObjectURL(f); urls.current.add(src);
      next.push({ id: uid++, name: f.name || "pasted-image.png", src, crop: null, status: "ready", progress: 0, text: "", confidence: null, error: "" });
    }
    setMsg(bad.join(" "));
    if (next.length) { setItems((xs) => [...xs, ...next]); setActiveId((a) => a ?? next[0].id); }
  }, []);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const files = Array.from(e.clipboardData?.items ?? []).filter((i) => i.kind === "file").map((i) => i.getAsFile()).filter((f): f is File => !!f);
      if (files.length) { e.preventDefault(); addFiles(files); }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [addFiles]);
  useEffect(() => { const u = urls.current; return () => { u.forEach((x) => URL.revokeObjectURL(x)); }; }, []);

  const rotate = async () => {
    if (!active) return;
    try {
      const img = await loadImg(active.src);
      const c = document.createElement("canvas"); c.width = img.naturalHeight; c.height = img.naturalWidth;
      const ctx = c.getContext("2d")!; ctx.translate(c.width / 2, c.height / 2); ctx.rotate(Math.PI / 2); ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
      const src = await canvasToUrl(c); urls.current.add(src);
      patch(active.id, { src, crop: null, status: "ready" });
    } catch (e) { setMsg((e as Error).message); }
  };

  const pos = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) };
  };
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => { if (!cropMode || !active) return; e.currentTarget.setPointerCapture(e.pointerId); const p = pos(e); setDrag({ sx: p.x, sy: p.y, c: { x: p.x, y: p.y, w: 0, h: 0 } }); };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => { if (!drag) return; const p = pos(e); setDrag({ ...drag, c: { x: Math.min(drag.sx, p.x), y: Math.min(drag.sy, p.y), w: Math.abs(p.x - drag.sx), h: Math.abs(p.y - drag.sy) } }); };
  const onUp = () => { if (!drag || !active) return; if (drag.c.w > 0.02 && drag.c.h > 0.02) { patch(active.id, { crop: drag.c, status: "ready" }); setCropMode(false); } setDrag(null); };

  const prepare = async (it: Item) => {
    const img = await loadImg(it.src);
    const W = img.naturalWidth, H = img.naturalHeight;
    const cr = it.crop ?? { x: 0, y: 0, w: 1, h: 1 };
    const sx = Math.round(cr.x * W), sy = Math.round(cr.y * H), sw = Math.max(1, Math.round(cr.w * W)), sh = Math.max(1, Math.round(cr.h * H));
    // Upscale small images – Tesseract works best with text around 20–30 px tall.
    const scale = Math.max(sw, sh) < 1000 ? 2 : 1;
    const c = document.createElement("canvas"); c.width = sw * scale; c.height = sh * scale;
    const ctx = c.getContext("2d")!; ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.imageSmoothingQuality = "high"; ctx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
    return { canvas: c, small: Math.min(sw, sh) < 40 };
  };

  const run = async (only?: number) => {
    const queue = items.filter((i) => (only ? i.id === only : i.status !== "done"));
    if (!queue.length) return;
    setBusy(true); setMsg("");
    let current = -1;
    try {
      // Loaded only when the user clicks – keeps tesseract.js out of the initial bundle and off the server.
      const { createWorker } = await import("tesseract.js");
      const worker = await createWorker(lang, 1, {
        logger: (m: { status: string; progress: number }) => { if (current > 0 && m.status === "recognizing text") patch(current, { progress: Math.round(m.progress * 100) }); },
      });
      try {
        for (const it of queue) {
          current = it.id;
          patch(it.id, { status: "working", progress: 0, error: "" });
          try {
            const { canvas, small } = await prepare(it);
            const { data } = await worker.recognize(canvas);
            const text = (data.text ?? "").replace(/\n{3,}/g, "\n\n").trimEnd();
            const conf = Math.round(data.confidence ?? 0);
            let error = "";
            if (!text.trim()) error = "No text found. Try a sharper, well-lit image, crop to the text, rotate it upright, or pick the correct language.";
            else if (conf < 60 || small) error = `Low confidence (${conf}%). The image may be blurry, small, skewed or in a different language – check the text carefully.`;
            patch(it.id, { status: text.trim() ? "done" : "error", progress: 100, text, confidence: conf, error });
          } catch (e) {
            patch(it.id, { status: "error", error: (e as Error).message || "Recognition failed for this image." });
          }
        }
      } finally { await worker.terminate(); }
    } catch {
      setMsg("Could not load the OCR engine or language data. Check your internet connection (language files are downloaded once) and try again.");
      setItems((xs) => xs.map((x) => (x.status === "working" ? { ...x, status: "ready" } : x)));
    } finally { setBusy(false); }
  };

  const remove = (id: number) => { setItems((xs) => xs.filter((x) => x.id !== id)); if (activeId === id) setActiveId(items.find((x) => x.id !== id)?.id ?? null); };
  const clearText = () => active && patch(active.id, { text: "", confidence: null, status: "ready", error: "" });
  const resetAll = () => { setItems([]); setActiveId(null); setMsg(""); setCropMode(false); setLang("eng"); urls.current.forEach((x) => URL.revokeObjectURL(x)); urls.current.clear(); };
  const allText = items.filter((i) => i.text).map((i) => (items.length > 1 ? `--- ${i.name} ---\n${i.text}` : i.text)).join("\n\n");
  const copy = async () => { try { await navigator.clipboard.writeText(active?.text || allText); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { setMsg("Clipboard blocked – select the text and copy manually."); } };
  const download = () => {
    const blob = new Blob([allText], { type: "text/plain;charset=utf-8" });
    const u = URL.createObjectURL(blob); const el = document.createElement("a"); el.href = u; el.download = "image-to-text.txt"; el.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
  };
  const shown = drag?.c ?? active?.crop ?? null;

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); addFiles(Array.from(e.dataTransfer.files)); }}
        className={`${card} p-6 border-2 border-dashed text-center transition-colors ${over ? "border-brand-orange bg-brand-orange/5" : ""}`}>
        <p className="text-[15px] font-bold">Drop images here, paste with Ctrl/⌘+V, or</p>
        <button type="button" onClick={() => fileRef.current?.click()} className={`${btn} mt-3 bg-brand-orange text-white`}>Choose images</button>
        <input ref={fileRef} type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" multiple className="hidden" onChange={(e) => { addFiles(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
        <p className="mt-2 text-[12px] text-zinc-500">JPG, JPEG, PNG, WebP · up to 15 MB each · processed in your browser, never uploaded or stored.</p>
      </div>
      {msg && <p role="alert" className="text-[13px] font-semibold text-red-600">{msg}</p>}

      {items.length > 0 && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className={`${card} p-4 sm:p-5 space-y-3 min-w-0`}>
            <div className="flex gap-2 overflow-x-auto pb-1" role="list" aria-label="Image queue">
              {items.map((it) => (
                <div key={it.id} role="listitem" className={`relative shrink-0 rounded-xl border-2 ${it.id === activeId ? "border-brand-orange" : "border-transparent"}`}>
                  <button type="button" onClick={() => { setActiveId(it.id); setCropMode(false); }} aria-label={`Select ${it.name}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={it.src} alt="" className="h-16 w-16 object-cover rounded-lg" />
                  </button>
                  <span className={`absolute bottom-0.5 left-0.5 text-[10px] font-bold px-1 rounded ${it.status === "done" ? "bg-emerald-600 text-white" : it.status === "error" ? "bg-red-600 text-white" : it.status === "working" ? "bg-brand-orange text-white" : "bg-zinc-800/70 text-white"}`}>{it.status === "working" ? `${it.progress}%` : it.status}</span>
                  <button type="button" onClick={() => remove(it.id)} aria-label={`Remove ${it.name}`} disabled={busy} className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-zinc-900 text-white text-[11px]">✕</button>
                </div>
              ))}
            </div>
            {active && (
              <>
                <div className="flex justify-center bg-zinc-100 dark:bg-zinc-950 rounded-xl overflow-hidden">
                <div className="relative inline-block select-none touch-none"
                  onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} style={{ cursor: cropMode ? "crosshair" : "default" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={active.src} alt={`Preview of ${active.name}`} className="block max-w-full max-h-[460px] w-auto h-auto" draggable={false} />
                  {shown && <div className="absolute border-2 border-brand-orange bg-brand-orange/10 pointer-events-none" style={{ left: `${shown.x * 100}%`, top: `${shown.y * 100}%`, width: `${shown.w * 100}%`, height: `${shown.h * 100}%` }} />}
                </div>
                </div>
                <p className="text-[12px] text-zinc-500 truncate">{active.name}{active.crop ? " · cropped area will be read" : ""}{cropMode ? " · drag a rectangle over the text" : ""}</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={rotate} disabled={busy} className={ghost}>⟳ Rotate 90°</button>
                  <button type="button" onClick={() => setCropMode((c) => !c)} disabled={busy} aria-pressed={cropMode} className={`${ghost} ${cropMode ? "bg-brand-orange/10" : ""}`}>{cropMode ? "Cancel crop" : "✂ Crop"}</button>
                  {active.crop && <button type="button" onClick={() => patch(active.id, { crop: null })} disabled={busy} className={ghost}>Remove crop</button>}
                </div>
              </>
            )}
            <div className="flex flex-wrap items-end gap-2 pt-1">
              <label className="text-[13px] font-bold">Language
                <select value={lang} onChange={(e) => setLang(e.target.value)} disabled={busy} className="block mt-1 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2 text-[14px]">
                  {LANGS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
              </label>
              <button type="button" onClick={() => run(active?.id)} disabled={busy || !active} className={`${btn} bg-brand-orange text-white`}>{busy ? "Reading…" : "Extract text"}</button>
              {items.length > 1 && <button type="button" onClick={() => run()} disabled={busy} className={ghost}>Extract all ({items.filter((i) => i.status !== "done").length})</button>}
            </div>
          </div>

          <div className={`${card} p-4 sm:p-5 flex flex-col min-w-0`} aria-live="polite">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h2 className="text-[16px] font-bold">Extracted text</h2>
              {active?.confidence != null && <span className={`text-[12px] font-bold px-2 py-0.5 rounded-full ${active.confidence >= 80 ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : active.confidence >= 60 ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : "bg-red-500/15 text-red-700 dark:text-red-300"}`}>Confidence {active.confidence}%</span>}
            </div>
            {active?.status === "working" && (
              <div className="mb-2"><div className="h-2 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden"><div className="h-full bg-brand-orange transition-all" style={{ width: `${active.progress}%` }} /></div><p className="text-[12px] text-zinc-500 mt-1">Recognising… {active.progress}% (first run downloads the language model)</p></div>
            )}
            {active?.error && <p role="alert" className="mb-2 text-[13px] font-semibold text-amber-700 dark:text-amber-400">{active.error}</p>}
            <textarea aria-label="Extracted text (editable)" value={active?.text ?? ""} onChange={(e) => active && patch(active.id, { text: e.target.value })}
              placeholder="Text from the selected image appears here. You can edit it." className="flex-1 min-h-[320px] w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 p-3 text-[14px] font-mono whitespace-pre-wrap focus:outline-none focus:ring-2 focus:ring-brand-orange/40" />
            <div className="flex flex-wrap gap-2 mt-3">
              <button type="button" onClick={copy} disabled={!active?.text} className={`${btn} bg-brand-orange text-white`}>{copied ? "Copied!" : "Copy"}</button>
              <button type="button" onClick={download} disabled={!allText} className={ghost}>Download .txt{items.filter((i) => i.text).length > 1 ? " (all)" : ""}</button>
              <button type="button" onClick={clearText} disabled={!active?.text} className={ghost}>Clear text</button>
              <button type="button" onClick={resetAll} disabled={busy} className={ghost}>Reset all</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
