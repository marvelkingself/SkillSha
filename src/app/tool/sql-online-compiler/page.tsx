import type { Metadata } from "next";
import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, type Faq } from "@/components/tools/shared/ToolPageShell";
import SqlCompilerLoader from "@/components/tools/sql/SqlCompilerLoader";
import { toolUrl } from "@/data/skillsha-tools";

const SLUG = "sql-online-compiler";
const TITLE = "SQL Online Compiler: Write and Run SQL on a Sample Database";
const DESC =
  "Free SQL online compiler and editor. Write and run SQL queries in your browser on a sample Students, Courses, Employees and Departments database — SELECT, JOIN, GROUP BY and more.";
const URL = toolUrl(SLUG);

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "SkillSha", title: TITLE, description: DESC, url: URL, locale: "en_IN", images: [{ url: "https://skillsha.com/files/logo-icon.png", alt: "Skillsha SQL Online Compiler" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["https://skillsha.com/files/logo-icon.png"] },
};

const FAQS: Faq[] = [
  { q: "Is this SQL online compiler free?", a: "Yes. It is completely free, needs no sign-up, and works on desktop and mobile browsers." },
  { q: "Which SQL dialect does it use?", a: "It runs SQLite compiled to WebAssembly. Standard SQL such as SELECT, INSERT, UPDATE, DELETE, CREATE TABLE, DROP TABLE, JOINs, GROUP BY, HAVING, subqueries and aggregate functions works the same way it does in MySQL or PostgreSQL. A few vendor-specific features (stored procedures, some date functions) differ." },
  { q: "Is my SQL sent to a server?", a: "No. The database is created inside your browser tab. Your queries never touch Skillsha’s servers or any production database, and everything resets when you refresh." },
  { q: "What tables are in the sample database?", a: "departments, students, courses, enrollments and employees — linked with foreign keys so you can practise joins, grouping and subqueries on realistic data." },
  { q: "Can I create my own tables?", a: "Yes. Run CREATE TABLE and INSERT statements; the schema panel updates immediately. Use Reset database to return to the original sample data." },
  { q: "How do I run multiple queries at once?", a: "Separate statements with semicolons. Each statement’s result appears as its own table or success message, in order." },
];

export default function Page() {
  return (
    <ToolPageShell
      slug={SLUG}
      title={TITLE}
      badge="Developer Tool · Free"
      description={DESC}
      faqs={FAQS}
      appCategory="DeveloperApplication"
      intro={<p>Practise SQL without installing anything. This online SQL editor runs a real SQLite engine in your browser, preloaded with a realistic college database. Write a query, press <b>Run</b> (or Ctrl + Enter) and see results instantly.</p>}
      tool={<SqlCompilerLoader />}
    >
      <Section title="How to use the online SQL editor">
        <Steps items={[
          "Pick an example from the chips above the editor, or type your own query.",
          "Press Run SQL or Ctrl/Cmd + Enter. Multiple statements separated by ; run in order.",
          "Results appear as tables with row counts and execution time.",
          "Browse the schema panel to see every table, column and primary key. Click a table name to preview it.",
          "Experiment freely with INSERT, UPDATE, DELETE or CREATE TABLE — click Reset database to start fresh.",
        ]} />
      </Section>

      <Section title="Sample database schema">
        <p>The practice database models a small college and its staff:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><b>departments</b> (dept_id, dept_name, location)</li>
          <li><b>students</b> (student_id, name, email, city, dept_id → departments, year, cgpa)</li>
          <li><b>courses</b> (course_id, title, dept_id → departments, credits, fee)</li>
          <li><b>enrollments</b> (enrollment_id, student_id → students, course_id → courses, grade, enrolled_on)</li>
          <li><b>employees</b> (emp_id, name, role, dept_id → departments, salary, manager_id → employees, hired_on)</li>
        </ul>
      </Section>

      <Section title="SQL commands you can practise">
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            ["SELECT … WHERE … ORDER BY", "Filter and sort rows"],
            ["GROUP BY + COUNT/SUM/AVG/MIN/MAX", "Summarise data"],
            ["INNER / LEFT JOIN", "Combine related tables"],
            ["HAVING & subqueries", "Filter groups and nest queries"],
            ["INSERT / UPDATE / DELETE", "Change data"],
            ["CREATE TABLE / DROP TABLE", "Define and remove tables"],
          ].map(([a, b]) => (
            <div key={a} className="p-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-900/40">
              <h3 className="font-mono text-[13.5px] font-bold text-brand-orange">{a}</h3>
              <p className="text-[13.5px] text-zinc-600 dark:text-zinc-400 mt-1">{b}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Example: top student in each department">
        <p>This query joins students to departments and uses a correlated subquery to find the highest CGPA per department:</p>
        <Formula>
          <pre className="whitespace-pre">{`SELECT d.dept_name, s.name, s.cgpa
FROM students s
JOIN departments d ON d.dept_id = s.dept_id
WHERE s.cgpa = (
  SELECT MAX(cgpa) FROM students WHERE dept_id = s.dept_id
)
ORDER BY s.cgpa DESC;`}</pre>
        </Formula>
        <p>Copy it into the editor and run it. Then try changing <code>MAX</code> to <code>MIN</code>, or add <code>WHERE d.location = &apos;Block A&apos;</code>.</p>
      </Section>

      <Section title="Why practise SQL here">
        <ul className="list-disc pl-5 space-y-2">
          <li>Zero setup — no database installation, accounts or downloads.</li>
          <li>Safe sandbox: nothing you run can affect real data.</li>
          <li>Realistic relational data for interview and placement test practice.</li>
          <li>Helpful error messages that suggest the right table name when you make a typo.</li>
        </ul>
        <Note>SQL is a core skill for data analyst and data science roles. Go further with Skillsha’s <Link href="/course/data-analytics-course-with-gen-ai" className="text-brand-orange font-semibold hover:underline">Data Analytics course</Link>.</Note>
      </Section>
    </ToolPageShell>
  );
}
