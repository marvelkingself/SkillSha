"use client";

import { useMemo, useState } from "react";
import { analyse, type Checklist } from "@/lib/tools/offerLetterRules";

const card = "rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-zinc-900/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)]";
const input = "w-full rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-2.5 text-[15px] text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/40";

const EMPTY: Checklist = { company: "", website: "", email: "", phone: "", address: "", hr: "" };

const SAMPLE = `Dear Candidate,

Congratulations! You have been selected for the post of Data Entry Executive at a leading MNC on the basis of your resume. No interview is required.

Salary: Rs 45,000 per month. Work from home and earn daily.

To confirm your seat, pay a refundable security deposit of Rs 4,999 via UPI to hrdesk@ybl within 24 hours. Send your Aadhaar and PAN card on WhatsApp.

Regards,
HR Team
careers.mnc.hiring@gmail.com`;

const CAT = {
  low: { label: "Low Risk Indicators", cls: "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300", icon: "verified_user", text: "We found few or no common scam indicators. That does not prove the offer is genuine – still verify the company independently." },
  verify: { label: "Needs Further Verification", cls: "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300", icon: "help", text: "Some details are unusual or missing. Confirm the offer through the company’s official website and HR before you share documents or accept." },
  high: { label: "High Risk Indicators", cls: "border-red-500/40 bg-red-500/10 text-red-800 dark:text-red-300", icon: "report", text: "The text contains strong warning signs commonly seen in job scams. Do not pay any money or share OTPs/bank details until you have verified the offer independently." },
};
const SEV = { high: "bg-red-500/10 text-red-700 dark:text-red-300", medium: "bg-amber-500/10 text-amber-700 dark:text-amber-300", low: "bg-zinc-200/70 dark:bg-white/10 text-zinc-700 dark:text-zinc-300" };

function escapeRe(s: string) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

export default function OfferLetterChecker() {
  const [text, setText] = useState("");
  const [c, setC] = useState<Checklist>(EMPTY);
  const [ran, setRan] = useState(false);

  const res = useMemo(() => (ran ? analyse(text, c) : null), [ran, text, c]);
  const highlighted = useMemo(() => {
    if (!res) return null;
    const terms = [...new Set(res.findings.flatMap((f) => f.matches))].filter((m) => m.length > 2 && text.includes(m));
    if (!terms.length) return [text];
    const re = new RegExp(`(${terms.map(escapeRe).join("|")})`, "g");
    return text.split(re).map((part, i) => (terms.includes(part) ? <mark key={i} className="bg-red-500/20 text-inherit rounded px-0.5">{part}</mark> : part));
  }, [res, text]);

  const set = (k: keyof Checklist) => (e: React.ChangeEvent<HTMLInputElement>) => { setC({ ...c, [k]: e.target.value }); };
  const canRun = text.trim().length >= 40;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-4 flex items-start gap-2 p-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] text-[13px] text-zinc-700 dark:text-zinc-300">
        <span className="material-symbols-outlined text-emerald-600 text-[20px]" aria-hidden="true">lock</span>
        <span><b>Private by design:</b> your text is analysed only inside this browser tab. Nothing is uploaded, stored or sent to any AI service. Refreshing the page clears it. You can remove your name and personal details before pasting.</span>
      </div>
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5">
        <div className={`${card} p-5 sm:p-6`}>
          <label htmlFor="offer-text" className="block text-[15px] font-bold text-zinc-900 dark:text-white mb-2">1. Paste the offer letter or recruiter message</label>
          <textarea id="offer-text" rows={14} value={text} onChange={(e) => { setText(e.target.value); setRan(false); }} placeholder="Paste the full text of the offer letter, email or WhatsApp message here…" className={`${input} font-mono text-[13.5px] leading-relaxed`} />
          <div className="mt-1 text-[12px] text-zinc-500">{text.trim().length} characters{text.trim() && !canRun ? " – paste at least 40 characters" : ""}</div>
        </div>
        <div className={`${card} p-5 sm:p-6`}>
          <h2 className="text-[15px] font-bold text-zinc-900 dark:text-white mb-1">2. Company information checklist</h2>
          <p className="text-[12.5px] text-zinc-500 mb-3">Fill in what the letter or recruiter gave you. Leave blank if not provided.</p>
          <div className="space-y-2.5">
            {([["company", "Company name", "e.g. Acme Technologies Pvt Ltd"], ["website", "Official website", "e.g. acme.com"], ["email", "Recruiter’s email", "e.g. hr@acme.com"], ["phone", "Recruiter’s phone", "e.g. +91 …"], ["address", "Office address", "Street, city"], ["hr", "HR contact person", "Name / designation"]] as const).map(([k, l, ph]) => (
              <label key={k} className="block text-[12.5px] font-bold text-zinc-700 dark:text-zinc-300">{l}
                <input value={c[k]} onChange={(e) => { set(k)(e); setRan(false); }} placeholder={ph} className={`${input} mt-1`} />
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" disabled={!canRun} onClick={() => setRan(true)} className="px-6 py-3 rounded-xl text-[15px] font-bold bg-brand-orange text-white disabled:opacity-40">Check risk indicators</button>
        <button type="button" onClick={() => { setText(SAMPLE); setC({ ...EMPTY, email: "careers.mnc.hiring@gmail.com" }); setRan(true); }} className="px-4 py-3 rounded-xl text-[14px] font-bold border border-zinc-300 dark:border-white/15 hover:border-brand-orange/50">Try a sample scam letter</button>
        <button type="button" onClick={() => { setText(""); setC(EMPTY); setRan(false); }} className="px-4 py-3 rounded-xl text-[14px] font-bold bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">Clear everything</button>
      </div>

      {res && (
        <div className="mt-6 space-y-5" aria-live="polite">
          <div className={`p-5 sm:p-6 rounded-3xl border ${CAT[res.category].cls}`}>
            <div className="flex flex-wrap items-center gap-4">
              <span className="material-symbols-outlined text-[40px]" aria-hidden="true">{CAT[res.category].icon}</span>
              <div className="flex-1 min-w-[200px]">
                <div className="text-[12px] font-bold uppercase tracking-wider opacity-80">Preliminary automated risk assessment</div>
                <div className="text-2xl font-bold">{CAT[res.category].label}</div>
                <p className="mt-1 text-[14px] text-zinc-700 dark:text-zinc-300">{CAT[res.category].text}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold">{res.score}</div>
                <div className="text-[11px] font-bold uppercase opacity-80">risk score / 100</div>
              </div>
            </div>
            <div className="mt-4 h-2.5 rounded-full bg-white/60 dark:bg-white/10 overflow-hidden"><div className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-red-600" style={{ width: `${res.score}%` }} /></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <div className={`${card} p-5 sm:p-6`}>
              <h3 className="text-[16px] font-bold text-zinc-900 dark:text-white mb-3">Indicators found ({res.findings.length})</h3>
              {res.findings.length === 0 ? <p className="text-[14px] text-zinc-500">No common scam phrases detected in the text.</p> : (
                <ul className="space-y-3">
                  {res.findings.map((f) => (
                    <li key={f.id} className="p-3 rounded-xl border border-zinc-200 dark:border-white/10">
                      <div className="flex items-center gap-2"><span className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${SEV[f.severity]}`}>{f.severity}</span><span className="font-semibold text-[14.5px] text-zinc-900 dark:text-white">{f.label}</span></div>
                      <p className="mt-1.5 text-[13.5px] text-zinc-600 dark:text-zinc-400">{f.why}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1">{f.matches.map((m) => <code key={m} className="text-[12px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-white/10 break-all">{m}</code>)}</div>
                    </li>
                  ))}
                </ul>
              )}
              {res.positives.length > 0 && (
                <div className="mt-4">
                  <div className="text-[13px] font-bold text-emerald-700 dark:text-emerald-400 mb-1">Details usually seen in genuine letters</div>
                  <ul className="list-disc pl-5 text-[13.5px] text-zinc-700 dark:text-zinc-300">{res.positives.map((p) => <li key={p}>{p}</li>)}</ul>
                  <p className="mt-1 text-[12px] text-zinc-500">Scammers can copy these too, so they only slightly lower the score.</p>
                </div>
              )}
            </div>
            <div className={`${card} p-5 sm:p-6`}>
              <h3 className="text-[16px] font-bold text-zinc-900 dark:text-white mb-3">Recommended verification steps</h3>
              <ol className="list-decimal pl-5 space-y-2 text-[14px] text-zinc-700 dark:text-zinc-300">
                <li>Never pay any fee or deposit to secure an unverified job.</li>
                <li>Find the company’s official website yourself (search, don’t click links in the letter) and check its careers page for this role.</li>
                <li>Call or email HR using contact details from the official website – not the ones in the letter.</li>
                <li>Check that the recruiter’s email domain exactly matches the company’s website domain.</li>
                <li>Look up the company on the MCA portal (CIN) and on LinkedIn; check employee profiles.</li>
                <li>Never share OTPs, passwords, card PIN/CVV or net-banking details.</li>
                <li>Be very cautious of urgent payment demands or “offer expires today” pressure.</li>
                <li>If you’ve been defrauded, report it at cybercrime.gov.in or call 1930 (India).</li>
              </ol>
              {res.missing.length > 0 && <p className="mt-4 text-[13px] text-zinc-600 dark:text-zinc-400"><b>Not provided:</b> {res.missing.join(", ")}.</p>}
            </div>
          </div>

          {highlighted && res.findings.length > 0 && (
            <div className={`${card} p-5 sm:p-6`}>
              <h3 className="text-[16px] font-bold text-zinc-900 dark:text-white mb-3">Your text with flagged phrases highlighted</h3>
              <div className="whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-zinc-800 dark:text-zinc-200 max-h-96 overflow-auto">{highlighted}</div>
            </div>
          )}
          <p className="text-[12.5px] text-zinc-500">This is an automated, pattern-based preliminary assessment – not official verification. It cannot confirm that any letter is genuine or fake, and it makes no claim about any named company. Always verify directly with the employer.</p>
        </div>
      )}
    </div>
  );
}
