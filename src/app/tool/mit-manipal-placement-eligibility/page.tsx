import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Sources } from "@/components/tools/shared/ToolPageShell";
import PlacementEligibility from "@/components/tools/placement/PlacementEligibility";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "mit-manipal-placement-eligibility";
const TITLE = "MIT Manipal Placement Eligibility: Which Companies Can You Apply To?";
const DESC = "Check MIT Manipal placement eligibility by CGPA, branch, active backlogs and backlog history. See eligible, potentially eligible and not eligible recruiter profiles and add criteria from real company notifications.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "MIT Manipal Placement Eligibility Checker by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Manipal · Campus placements" description={DESC} appCategory="BusinessApplication"
      intro={<p><b>Whether you can apply to a company at MIT Manipal depends on three things in almost every job notification: your CGPA, your branch and your backlogs.</b> Enter your profile below to compare it against a set of recruiter profiles and see which ones you are eligible for, which are borderline, and exactly which criterion rules you out. Because company cut-offs change every season, you can also add companies with the criteria from their actual notification.</p>}
      tool={<PlacementEligibility />}
      faqs={[
        { q: "What CGPA is needed for placements at MIT Manipal?", a: "There is no single published CGPA for all companies. Each recruiter sets its own cut-off in its job notification, commonly somewhere between 6 and 8 on the 10-point scale, and the Placement Office applies it. Check the notification for every company you are interested in." },
        { q: "Can I sit for placements with a backlog at MIT Manipal?", a: "It depends on the company. Many notifications require no active backlogs, some allow one, and some also exclude students who ever had a backlog. Clearing backlogs before the placement season keeps the most options open." },
        { q: "Are the company criteria on this page official?", a: "No. The built-in profiles are indicative examples of typical criteria, labelled 'indicative, not verified'. MIT Manipal does not publish company-wise cut-offs publicly. Use the 'Add a company' form to enter criteria from an official notification." },
        { q: "What does 'potentially eligible' mean?", a: "Your CGPA is within 0.2 of the cut-off, or the company decides on backlog history case by case. You should read the notification carefully or ask the Placement Office before applying." },
        { q: "Is my data stored anywhere?", a: "No. The check runs in your browser. Companies you add are saved only in your browser's local storage." },
      ]}>
      <Note><b>Indicative only.</b> The recruiter profiles here are illustrative and are not published by MIT Manipal or by any company. Actual eligibility is decided by each company&apos;s job notification and the Placement Office. Always follow the official notification.</Note>
      <Section title="How do I check my placement eligibility?">
        <Steps items={["Enter your CGPA on the 10-point scale and choose your branch.", "Add your current year, graduation year and number of active backlogs.", "Tick the box if you have had backlogs in the past that are now cleared.", "Filter the table by Eligible, Potentially eligible or Not eligible, and tap any row to see which criteria passed or failed.", "Add real companies from their notifications to keep an up-to-date list for your batch."]} />
      </Section>
      <Section title="Which criteria decide placement eligibility?">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><b>CGPA cut-off</b> – the minimum cumulative GPA on a 10-point scale. Some notifications also ask for minimum percentages in Class 10 and 12.</li>
          <li><b>Eligible branches</b> – software roles are often open to CSE and allied branches, sometimes to circuit branches (ECE, EEE, EIE), and mass recruiters may open to all branches. Core roles list specific branches.</li>
          <li><b>Active backlogs</b> – subjects not yet cleared at the time of the drive.</li>
          <li><b>Backlog history</b> – whether a previously failed and since-cleared subject is acceptable.</li>
          <li><b>Graduation year</b> – drives are normally for the batch graduating that year.</li>
        </ul>
        <p>The checker marks you <b>eligible</b> only when every listed criterion is met, <b>potentially eligible</b> if one criterion is borderline, and <b>not eligible</b> if any criterion clearly fails.</p>
      </Section>
      <Section title="How to improve your placement chances">
        <p>Raise your CGPA early – a cut-off cannot be negotiated during the drive. Clear backlogs before the final year. Prepare aptitude and coding with the <Link href="/tool/ltimindtree-placement-practice-test" className={a}>placement practice test</Link>, convert your grades with the <Link href="/tool/manipal-gpa-calculator" className={a}>Manipal GPA calculator</Link>, and polish your resume with the <Link href="/tools/ats-resume-checker" className={a}>ATS Resume Checker</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "Manipal Institute of Technology – official website", href: "https://www.manipal.edu/mit.html" },
        { label: "Manipal Academy of Higher Education – placements", href: "https://www.manipal.edu/mu/campus-life/placement.html" },
      ]} />
    </ToolPageShell>
  );
}
