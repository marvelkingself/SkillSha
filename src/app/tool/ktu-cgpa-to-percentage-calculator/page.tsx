import Link from "next/link";
import ConverterPage from "@/components/tools/converter/ConverterPage";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "ktu-cgpa-to-percentage-calculator";
const TITLE = "KTU CGPA to Percentage Calculator";
const DESC = "Convert KTU (APJ Abdul Kalam Technological University) CGPA to percentage under the current 2019-scheme order (CGPA × 10) or the earlier 10 × CGPA − 2.5 rule.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "KTU CGPA to Percentage Calculator by Skillsha");

export default function Page() {
  return (
    <ConverterPage uni="ktu" slug={SLUG} title={TITLE} description={DESC} badge="KTU · 2019 & 2015 schemes" name="KTU" fullName="APJ Abdul Kalam Technological University" example="7.85"
      intro={<p>Convert your APJ Abdul Kalam Technological University CGPA to percentage. Since the 2023 university order, the 2019 scheme uses <b>Percentage = CGPA × 10</b>. The earlier 10 × CGPA − 2.5 rule is also available for documents issued before the change.</p>}
      warning={<>Do not confuse KTU’s <b>CGPA-to-percentage conversion</b> with its <b>SGPA grade-point calculation</b>. This page converts a CGPA you already have into a percentage. To calculate SGPA from your grades and credits, use the <Link href="/tool/ktu-sgpa-calculator" className="text-brand-orange font-semibold hover:underline">KTU SGPA Calculator</Link>.</>}
      faqs={[
        { q: "How do I convert KTU CGPA to percentage?", a: "For the 2019 scheme, KTU U.O. No. 1584/2023 amended Regulation R6.21 so that Percentage = CGPA × 10. For example, 7.85 CGPA = 78.5%." },
        { q: "What was the old KTU formula?", a: "The original 2019 regulation used Percentage = 10 × CGPA − 2.5. It was replaced after the Academic Council meeting of 9 June 2023." },
        { q: "Which formula applies to the KTU 2015 scheme?", a: "10 × CGPA − 2.5 is commonly cited for the 2015 scheme, but we could not confirm it from an official order, so it is marked unverified." },
        { q: "Is CGPA to percentage the same as SGPA calculation?", a: "No. SGPA is calculated from grade points and credits for one semester. CGPA-to-percentage only converts your final cumulative GPA into an equivalent percentage." },
        { q: "Is this calculator official?", a: "No. It is an independent Skillsha tool. Use the percentage stated on your KTU documents for official purposes." },
      ]}
    />
  );
}
