import ConverterPage from "@/components/tools/converter/ConverterPage";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "vtu-cgpa-to-percentage-calculator";
const TITLE = "VTU CGPA to Percentage Calculator";
const DESC = "Convert VTU CGPA to percentage for your scheme: (CGPA − 0.75) × 10 for 2015/2017/2018 CBCS schemes and CGPA × 10 for 2021/2022 schemes, with full working.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "VTU CGPA to Percentage Calculator by Skillsha");

export default function Page() {
  return (
    <ConverterPage uni="vtu" slug={SLUG} title={TITLE} description={DESC} badge="VTU · 2015 – 2022 schemes" name="VTU" fullName="Visvesvaraya Technological University" example="8.2"
      intro={<p>Visvesvaraya Technological University has changed its conversion rule between schemes, so one formula does not fit every batch. Pick your scheme, enter your CGPA, and see the equivalent percentage and the working.</p>}
      warning={<>VTU schemes differ. <b>(CGPA − 0.75) × 10</b> applies to the 2015, 2017 and 2018 CBCS schemes. The 2021 and 2022 schemes are widely reported to use <b>CGPA × 10</b>. Your grade card or the VTU notification for your scheme is final.</>}
      faqs={[
        { q: "What is the VTU CGPA to percentage formula?", a: "For the 2015, 2017 and 2018 CBCS schemes VTU uses Percentage = (CGPA − 0.75) × 10. For the 2021 and 2022 schemes the reported rule is Percentage = CGPA × 10." },
        { q: "What is 8.2 CGPA in percentage in VTU?", a: "Under the 2018 scheme, (8.2 − 0.75) × 10 = 74.5%. Under the 2021 or 2022 scheme, 8.2 × 10 = 82%." },
        { q: "Why does VTU subtract 0.75?", a: "The 0.75 offset was set so that converted percentages under CBCS line up with the marks students actually scored. Later schemes moved to a direct ×10 rule." },
        { q: "How do I know my VTU scheme?", a: "Your scheme is usually the year you joined (for example, the 2021 scheme for 2021–22 admissions) and is printed on your marks cards and in your subject codes." },
        { q: "Is this calculator official?", a: "No. It is a free Skillsha tool. VTU-issued documents are final." },
      ]}
    />
  );
}
