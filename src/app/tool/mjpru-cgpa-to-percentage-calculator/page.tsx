import Link from "next/link";
import ConverterPage from "@/components/tools/converter/ConverterPage";
import { Section } from "@/components/tools/shared/ToolPageShell";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "mjpru-cgpa-to-percentage-calculator";
const TITLE = "MJPRU CGPA to Percentage Calculator";
const DESC = "Convert Mahatma Jyotiba Phule Rohilkhand University (MJPRU) CGPA to percentage with selectable formulas, step-by-step working, a worked example and CGPA validation.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "MJPRU CGPA to Percentage Calculator by Skillsha");

export default function Page() {
  return (
    <ConverterPage uni="mjpru" slug={SLUG} title={TITLE} description={DESC} badge="MJPRU · Bareilly" name="MJPRU" fullName="Mahatma Jyotiba Phule Rohilkhand University" example="7.2"
      intro={<p>Students of <b>Mahatma Jyotiba Phule Rohilkhand University</b>, Bareilly, and its affiliated colleges often need a percentage for job forms, entrance exams and admissions. This <b>MJPRU CGPA to percentage calculator</b> converts your CGPA on the 10-point scale and shows every step – with an honest note about which formula is official.</p>}
      warning={<><b>Formula not officially verified.</b> We could not find an MJPRU ordinance or circular that fixes a CGPA-to-percentage rule. The default is CGPA × 10; CGPA × 9.5 (the UGC-CBCS style multiplier used by many state universities) is offered as an alternative. If your MJPRU marksheet or college states a different rule, choose <b>Custom formula</b>.</>}
      extra={
        <Section title="Which MJPRU formula should I use?">
          <p>Under NEP 2020 and CBCS, MJPRU marksheets show SGPA and CGPA on a 10-point scale. Unless your marksheet or an official notice prints a conversion, recruiters commonly accept <b>CGPA × 10</b>. Some institutions apply <b>CGPA × 9.5</b> following UGC guidance. Always ask your college examination cell before submitting an official percentage.</p>
          <p>Converting raw marks instead of CGPA? Use the <Link href="/tool/marks-percentage-calculator" className="text-brand-orange font-semibold hover:underline">Marks Percentage Calculator</Link>.</p>
        </Section>
      }
      faqs={[
        { q: "What is the MJPRU CGPA to percentage formula?", a: "MJPRU has not published a conversion rule that we could verify. The commonly used method is Percentage = CGPA × 10; some institutions use CGPA × 9.5. Check your marksheet for an official rule." },
        { q: "What is 7.2 CGPA in percentage at MJPRU?", a: "Using CGPA × 10 it is 72%; using CGPA × 9.5 it is 68.4%." },
        { q: "Is SGPA the same as CGPA?", a: "No. SGPA is for one semester; CGPA is the credit-weighted average of all semesters. Convert CGPA for an overall percentage." },
        { q: "Can CGPA be more than 10?", a: "No. MJPRU uses a 10-point scale, so the calculator rejects values above 10." },
        { q: "Is this tool affiliated with MJPRU?", a: "No. It is an independent Skillsha calculator; the university’s documents take precedence." },
      ]} />
  );
}
