import ConverterPage from "@/components/tools/converter/ConverterPage";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "dbatu-cgpa-to-percentage-calculator";
const TITLE = "DBATU CGPA to Percentage Calculator";
const DESC = "Convert DBATU (Dr. Babasaheb Ambedkar Technological University, Lonere) CGPA to percentage using (CGPA − 0.5) × 10 or CGPA × 10, with a scheme selector and full working.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "DBATU CGPA to Percentage Calculator by Skillsha");

export default function Page() {
  return (
    <ConverterPage uni="dbatu" slug={SLUG} title={TITLE} description={DESC} badge="DBATU Lonere" name="DBATU" fullName="Dr. Babasaheb Ambedkar Technological University" example="7.8"
      intro={<p>Convert your Dr. Babasaheb Ambedkar Technological University CGPA to an equivalent percentage. Choose between the statutory <b>(CGPA − 0.5) × 10</b> rule and the <b>CGPA × 10</b> rule used for absolute-grading batches, and see the exact working.</p>}
      warning={<>DBATU batches have used more than one rule. Online sources also quote (CGPA − 0.75) × 10 or CGPA × 9.5, but we found no official DBATU document supporting those, so they are not built in. Use <b>Custom formula</b> if your grade card states another rule.</>}
      faqs={[
        { q: "What is the DBATU CGPA to percentage formula?", a: "DBATU’s rules and regulations give Percentage = (CGPA − 0.5) × 10. Some absolute-grading curricula specify CGPA × 10 instead. Check which rule is printed on your grade card." },
        { q: "What is 7.8 CGPA in percentage for DBATU?", a: "Using (CGPA − 0.5) × 10, 7.8 CGPA = 73%. Using CGPA × 10 it would be 78%." },
        { q: "Is DBATU CGPA multiplied by 9.5?", a: "We could not find an official DBATU document that uses 9.5. If your institution uses it, enter it with the Custom formula option (subtract 0, multiply by 9.5)." },
        { q: "Is this an official DBATU tool?", a: "No. This is an independent Skillsha calculator for quick estimates. Your official transcript or a certificate from the university is final." },
      ]}
    />
  );
}
