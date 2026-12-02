/**
 * Rule-based, client-side job-offer risk indicators.
 * Nothing here contacts any server. Results are indicators, never verdicts.
 */

export type Severity = "high" | "medium" | "low";
export type Rule = { id: string; label: string; severity: Severity; why: string; patterns: RegExp[] };

export const RULES: Rule[] = [
  { id: "fee", label: "Asks for a fee or deposit", severity: "high", why: "Real employers do not charge candidates to get hired. Registration, security, training, kit, uniform or document fees are the most common sign of a job scam.",
    patterns: [/\b(registration|processing|security|refundable|training|kit|uniform|verification|documentation|onboarding|joining|interview|insurance|laptop)\s+(fee|fees|charges?|deposit|amount)\b/i, /\b(pay|deposit|transfer|remit)\b[^.\n]{0,40}\b(rs\.?|inr|₹|rupees|amount|fee)\b/i, /(₹|rs\.?\s?|inr\s?)\s?\d[\d,]*\s*(\/-)?[^.\n]{0,40}\b(fee|deposit|refundable|charges?)\b/i] },
  { id: "upi", label: "Payment via UPI, wallet or personal account", severity: "high", why: "Requests to pay through UPI IDs, Paytm/PhonePe/GPay or a personal bank account cannot be traced to a company and are typical of fraud.",
    patterns: [/\b[\w.-]+@(okaxis|oksbi|okhdfcbank|okicici|ybl|paytm|upi|ibl|axl)\b/i, /\b(upi|paytm|phonepe|google\s?pay|gpay)\b/i] },
  { id: "sensitive", label: "Asks for OTP, passwords or banking details", severity: "high", why: "No employer needs your OTP, net-banking password, card PIN or CVV. Sharing these can empty your bank account.",
    patterns: [/\b(otp|one[-\s]time\s+password|cvv|atm\s+pin|card\s+pin|net\s?banking\s+password|upi\s+pin)\b/i] },
  { id: "urgent", label: "Pressure to act immediately", severity: "medium", why: "Scammers create urgency so you pay or share details before verifying. Genuine offers give reasonable time to respond.",
    patterns: [/\bwithin\s+(24|48|12|2|6)\s*(hours|hrs)\b/i, /\b(immediately|urgent(ly)?|today itself|limited seats|last date today|offer (will )?expire)\b/i] },
  { id: "noInterview", label: "Offer without a real interview", severity: "medium", why: "Being selected without any interview or assessment, or after only a short chat, is unusual for genuine hiring.",
    patterns: [/\b(no|without)\s+(interview|test|assessment)\b/i, /\bdirect\s+(joining|selection|appointment)\b/i, /\bselected\s+(on the basis of|based on)\s+(your\s+)?(resume|cv|profile)\b/i] },
  { id: "salary", label: "Unrealistic pay or guarantees", severity: "medium", why: "Very high pay for little work, guaranteed income or 'earn from home daily' promises are common lures.",
    patterns: [/\b(guaranteed|assured)\s+(job|income|salary|placement)\b/i, /\bearn\s+(up\s*to\s+)?(rs\.?|₹|inr)?\s?\d[\d,]*\s*(per|\/)\s*(day|week)\b/i, /\b(part[-\s]time|work from home)\b[^.\n]{0,60}\b(daily|per day)\b/i] },
  { id: "taskScam", label: "Task, like or review based work", severity: "high", why: "Paid 'like YouTube videos', 'rate hotels' or 'complete tasks' jobs that later ask you to invest money are a widespread scam.",
    patterns: [/\b(like|subscribe|rate|review)\b[^.\n]{0,30}\b(videos?|hotels?|products?|apps?)\b[^.\n]{0,40}\b(earn|paid|commission)\b/i, /\b(prepaid|merchant)\s+tasks?\b/i] },
  { id: "chatOnly", label: "Contact only via WhatsApp / Telegram", severity: "medium", why: "Companies usually hire through official email and HR systems. Being asked to continue only on WhatsApp or Telegram is a warning sign.",
    patterns: [/\b(whatsapp|telegram)\b/i] },
  { id: "freemail", label: "Recruiter uses a free email address", severity: "medium", why: "Established companies send offers from their own domain (e.g. @company.com), not Gmail, Yahoo, Outlook or similar.",
    patterns: [/\b[\w.+-]+@(gmail|yahoo|ymail|outlook|hotmail|rediffmail|protonmail|aol|zoho|icloud|live)\.(com|in|co\.in)\b/i] },
  { id: "keepSecret", label: "Asks you to keep it confidential", severity: "low", why: "Being told not to discuss the offer with anyone can be a way to stop you from checking it.",
    patterns: [/\b(do not|don't)\s+(share|disclose|discuss)\b[^.\n]{0,40}\b(anyone|family|friends|others)\b/i] },
  { id: "bigBrand", label: "Uses a big-brand name with outside agency", severity: "low", why: "Fraudsters often impersonate well-known companies or claim to be an 'authorised agency'. Check directly with the company's careers page.",
    patterns: [/\b(authori[sz]ed|official)\s+(hiring\s+)?(partner|agency|vendor|consultant)\b/i, /\bon behalf of\b/i] },
  { id: "documents", label: "Asks for ID and bank documents", severity: "low", why: "Genuine employers do collect documents at joining, but sending Aadhaar, PAN, passbook or cheque copies before you have verified the offer can lead to identity misuse.",
    patterns: [/\b(aadhaar|aadhar|pan card|passbook|cancelled cheque|bank statement)\b/i] },
  { id: "grammar", label: "Generic greeting / poor formatting", severity: "low", why: "Letters addressed to 'Dear Candidate' with many errors can indicate a mass-produced fake. This alone proves nothing.",
    patterns: [/\bdear\s+(candidate|applicant|sir\/madam|sir or madam)\b/i, /!!+/] },
];

export const POSITIVE: { id: string; label: string; patterns: RegExp[] }[] = [
  { id: "ctc", label: "Mentions a CTC / salary breakup", patterns: [/\b(ctc|cost to company|basic salary|hra|salary break[-\s]?up)\b/i] },
  { id: "probation", label: "Mentions probation, notice period or policies", patterns: [/\b(probation|notice period|code of conduct|leave policy)\b/i] },
  { id: "reporting", label: "Names a reporting manager / location / date", patterns: [/\b(reporting (manager|to)|date of joining|work location)\b/i] },
  { id: "cin", label: "Contains a CIN or GSTIN", patterns: [/\b[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b/, /\b\d{2}[A-Z]{5}\d{4}[A-Z]\d[Z][A-Z\d]\b/] },
];

export type Checklist = { company: string; website: string; email: string; phone: string; address: string; hr: string };

const FREE_DOMAINS = ["gmail.com", "yahoo.com", "yahoo.in", "ymail.com", "outlook.com", "hotmail.com", "rediffmail.com", "protonmail.com", "aol.com", "icloud.com", "live.com", "zohomail.in"];

export function domainOf(s: string): string {
  const t = s.trim().toLowerCase();
  if (!t) return "";
  if (t.includes("@")) return t.split("@").pop()!.replace(/[^a-z0-9.-]/g, "");
  try {
    return new URL(t.startsWith("http") ? t : `https://${t}`).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export type Finding = { id: string; label: string; severity: Severity; why: string; matches: string[] };

export function analyse(text: string, c: Checklist) {
  const findings: Finding[] = [];
  for (const r of RULES) {
    const matches = new Set<string>();
    for (const p of r.patterns) {
      const g = new RegExp(p.source, p.flags.includes("g") ? p.flags : p.flags + "g");
      for (const m of text.matchAll(g)) if (m[0].trim()) matches.add(m[0].trim());
    }
    if (matches.size) findings.push({ id: r.id, label: r.label, severity: r.severity, why: r.why, matches: [...matches].slice(0, 5) });
  }

  // Checklist-based indicators
  const emailDom = domainOf(c.email);
  const siteDom = domainOf(c.website);
  if (c.email.trim() && FREE_DOMAINS.includes(emailDom) && !findings.some((f) => f.id === "freemail"))
    findings.push({ id: "freemailC", label: "Recruiter email is a free mailbox", severity: "medium", why: `The recruiter email uses ${emailDom}, a free email service rather than a company domain.`, matches: [c.email.trim()] });
  if (emailDom && siteDom && !FREE_DOMAINS.includes(emailDom) && emailDom !== siteDom && !emailDom.endsWith("." + siteDom))
    findings.push({ id: "domainMismatch", label: "Email domain does not match website", severity: "medium", why: `The email domain (${emailDom}) differs from the website domain (${siteDom}). Look-alike domains such as 'infosys-careers.in' are often used to impersonate real companies.`, matches: [emailDom, siteDom] });
  const missing = ([["company", "Company name"], ["website", "Official website"], ["email", "Recruiter email"], ["phone", "Recruiter phone"], ["address", "Office address"], ["hr", "HR contact"]] as const)
    .filter(([k]) => !c[k].trim()).map(([, l]) => l);
  if (missing.length >= 3)
    findings.push({ id: "missing", label: "Key company details missing", severity: missing.length >= 5 ? "medium" : "low", why: "Genuine offers clearly identify the employer, its address and an official contact. Missing details make the offer hard to verify.", matches: missing });

  const positives = POSITIVE.filter((p) => p.patterns.some((re) => re.test(text))).map((p) => p.label);

  const weight = { high: 30, medium: 12, low: 5 } as const;
  let score = findings.reduce((s, f) => s + weight[f.severity], 0) - positives.length * 3;
  score = Math.max(0, Math.min(100, score));
  const highs = findings.filter((f) => f.severity === "high").length;
  const category: "low" | "verify" | "high" = highs > 0 || score >= 45 ? "high" : score >= 15 ? "verify" : "low";
  return { findings: findings.sort((a, b) => weight[b.severity] - weight[a.severity]), positives, score, category, missing };
}
