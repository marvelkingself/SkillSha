import type { Branch, CompanyRule } from "@/data/manipalCompanies";

export type Profile = {
  cgpa: number;
  branch: Branch;
  activeBacklogs: number;
  hadBacklogs: boolean;
  gradYear: number;
};

export type Verdict = "eligible" | "potential" | "not";
export type Check = { label: string; ok: boolean | "maybe"; detail: string };

/** CGPA this close below a cut-off is shown as "potentially eligible" (rounding / relaxations are sometimes applied). */
export const CGPA_MARGIN = 0.2;

export function evaluate(p: Profile, c: CompanyRule): { verdict: Verdict; checks: Check[] } {
  const checks: Check[] = [];
  const gap = c.minCgpa - p.cgpa;
  checks.push({
    label: "CGPA",
    ok: gap <= 0 ? true : gap <= CGPA_MARGIN + 1e-9 ? "maybe" : false,
    detail: gap <= 0 ? `${p.cgpa} meets the ${c.minCgpa} cut-off` : `${p.cgpa} is ${gap.toFixed(2)} below the ${c.minCgpa} cut-off`,
  });
  const branchOk = c.branches === "all" || c.branches.includes(p.branch);
  checks.push({ label: "Branch", ok: branchOk, detail: branchOk ? (c.branches === "all" ? "Open to all branches" : `${p.branch} is listed`) : `${p.branch} is not in the listed branches` });
  checks.push({
    label: "Active backlogs",
    ok: p.activeBacklogs <= c.maxActiveBacklogs,
    detail: `${p.activeBacklogs} active (allowed: ${c.maxActiveBacklogs === 0 ? "none" : `up to ${c.maxActiveBacklogs}`})`,
  });
  if (p.hadBacklogs) {
    const h = c.backlogHistory;
    checks.push({ label: "Backlog history", ok: h === "allowed" ? true : h === "case-by-case" ? "maybe" : false, detail: h === "allowed" ? "Cleared backlogs are accepted" : h === "case-by-case" ? "Cleared backlogs judged case by case" : "Any backlog history disqualifies" });
  }
  if (c.gradYears && c.gradYears.length) {
    const ok = c.gradYears.includes(p.gradYear);
    checks.push({ label: "Graduation year", ok, detail: ok ? `${p.gradYear} batch accepted` : `Open to ${c.gradYears.join(", ")} only` });
  }
  const verdict: Verdict = checks.some((x) => x.ok === false) ? "not" : checks.some((x) => x.ok === "maybe") ? "potential" : "eligible";
  return { verdict, checks };
}
