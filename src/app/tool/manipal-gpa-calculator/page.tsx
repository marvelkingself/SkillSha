import type { Metadata } from "next";
import Link from "next/link";
import ToolPageShell, { Section, GradeTable, Steps, Note, Formula, type Faq } from "@/components/tools/shared/ToolPageShell";
import GpaCalculator from "@/components/tools/gpa/GpaCalculator";
import { SCHEMES } from "@/lib/grading/schemes";
import { toolUrl } from "@/data/skillsha-tools";

const SLUG = "manipal-gpa-calculator";
const TITLE = "Manipal (MAHE) GPA Calculator With MIT Manipal Grade Points";
const DESC =
  "Calculate your MIT Manipal GPA online with MAHE grade points (A+ = 10 to E = 5). Add courses and credits, get GPA, total credits and a clear calculation breakdown.";
const URL = toolUrl(SLUG);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "SkillSha", title: TITLE, description: DESC, url: URL, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "Manipal GPA Calculator by Skillsha" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://skillsha.com/files/logo-icon.png"] },
};

const FAQS: Faq[] = [
  { q: "What are the MIT Manipal grade points?", a: "MIT Manipal uses a 10-point scale: A+ = 10, A = 9, B = 8, C = 7, D = 6, E = 5. F (fail), I (incomplete) and DT (detained) carry 0 points. E is the minimum passing grade." },
  { q: "Does relative grading change my grade points?", a: "No. In larger classes MIT Manipal decides letter grades relative to the class (using the mean and standard deviation of marks). That affects which letter you receive, but once you have the letter, its grade point is fixed — A is always 9, B is always 8, and so on." },
  { q: "Is GPA the same as SGPA at Manipal?", a: "Manipal grade sheets usually say GPA for a single semester and CGPA for the cumulative figure. GPA here means the same thing many universities call SGPA." },
  { q: "Can students of KMC, MCOPS or other MAHE colleges use this?", a: "This calculator is set to the MIT Manipal (engineering) scale. Other MAHE constituent institutions can follow different regulations. If your grade card shows different points, use “View / edit grade points” to match them." },
  { q: "How do I calculate CGPA from semester GPAs?", a: "Do not average the GPAs directly. Multiply each semester GPA by its credits, add the results, and divide by total credits. The calculator does this automatically when you add more than one semester." },
];

export default function Page() {
  const grades = SCHEMES.manipal[0].grades;
  return (
    <ToolPageShell
      slug={SLUG}
      title={TITLE}
      badge="MAHE · MIT Manipal"
      description={DESC}
      faqs={FAQS}
      intro={<p>A quick, accurate GPA calculator for Manipal Institute of Technology students. Pick your letter grades, enter course credits, and see your semester GPA with every step shown — useful for checking grade sheets, internship applications and exchange-programme forms.</p>}
      tool={<GpaCalculator university="manipal" mode="sgpa" storageKey="skillsha-manipal-gpa" subjectPlaceholder="Course name" semesterLabel="Semester" resultLabel="GPA" />}
    >
      <Section title="How to calculate your Manipal GPA here">
        <Steps items={[
          "List each course from your semester — for example Engineering Mathematics III, Data Structures, or a lab.",
          "Enter the credit value from your programme structure (theory courses at MIT are commonly 3–4 credits).",
          "Choose the letter grade you received: A+, A, B, C, D, E, F, I or DT.",
          "Your GPA, total credits and weighted grade points update as you type.",
          "Add more semesters to see your cumulative CGPA across the programme.",
        ]} />
      </Section>

      <Section title="MIT Manipal grading system">
        <GradeTable grades={grades} />
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Relative versus absolute grading</h3>
        <p>For courses with a large number of students, MIT Manipal uses <b>relative grading</b>: the cut-offs for A+, A, B and so on are set using the class average and standard deviation of total marks (in-semester assessments plus end-semester exam). For small classes and some practical components, absolute mark cut-offs are used instead. Either way, the grade point attached to each letter does not change.</p>
        <Note>This tool follows the MIT Manipal engineering scale. Other MAHE institutions (medical, dental, pharmacy, management, etc.) may use different grade tables. Edit the grade points inside the calculator if your regulations differ.</Note>
      </Section>

      <Section title="GPA formula used">
        <Formula>GPA = Σ (Course credits × Grade points) ÷ Σ Course credits</Formula>
        <p>Courses graded F, I or DT add 0 to the numerator while their credits stay in the denominator until the course is cleared.</p>
      </Section>

      <Section title="Example: a typical MIT 3rd-semester GPA">
        <p>Suppose you take Engineering Mathematics III (4 credits, A), Data Structures (4 credits, A+), Digital Systems (3 credits, B), Object Oriented Programming (3 credits, B), Data Structures Lab (1 credit, A+) and Digital Systems Lab (1 credit, C).</p>
        <Formula>(4×9) + (4×10) + (3×8) + (3×8) + (1×10) + (1×7) = 36 + 40 + 24 + 24 + 10 + 7 = 141</Formula>
        <p>Total credits = 16, so <b>GPA = 141 ÷ 16 = 8.81</b>.</p>
      </Section>

      <Section title="Benefits for Manipal students">
        <ul className="list-disc pl-5 space-y-2">
          <li>Shows exactly how relative grades translate into GPA.</li>
          <li>Plan target grades before end-semester exams to reach a CGPA cut-off for minors, honours or placements.</li>
          <li>Entries stay saved in your browser for next semester.</li>
        </ul>
        <p>Building skills alongside your degree? Try the <Link href="/tool/sql-online-compiler" className="text-brand-orange font-semibold hover:underline">free SQL compiler</Link> or browse Skillsha <Link href="/courses" className="text-brand-orange font-semibold hover:underline">career courses</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
