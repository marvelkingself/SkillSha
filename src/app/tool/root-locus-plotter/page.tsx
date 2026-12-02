import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula } from "@/components/tools/shared/ToolPageShell";
import RootLocusPlotter from "@/components/tools/rootlocus/RootLocusPlotter";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "root-locus-plotter";
const TITLE = "Root Locus Plotter: Plot and All the Rules";
const DESC = "Free online root locus plotter and calculator: enter G(s)H(s), plot the root locus, and get branches, real-axis segments, asymptotes, centroid, breakaway points, departure angles, jω crossings and the stable K range.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Online Root Locus Plotter by Skillsha");

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Control systems · K ≥ 0" description={DESC}
      intro={<p>This <b>root locus plotter</b> draws how the closed-loop poles of 1 + K·G(s)H(s) = 0 move as the gain K increases from 0, and works through <b>all the classic root locus rules</b> for your system – number of branches, real-axis segments, asymptotes and centroid, breakaway and break-in points, angles of departure and arrival, imaginary-axis crossings and the range of K for stability. Drag the gain slider to watch the closed-loop poles move and see whether the system is stable.</p>}
      tool={<RootLocusPlotter />}
      faqs={[
        { q: "What is a root locus?", a: "It is the path traced in the s-plane by the roots of the characteristic equation 1 + K·G(s)H(s) = 0 as the gain K varies from 0 to ∞. It shows how stability and transient response change with gain." },
        { q: "How do I enter the transfer function?", a: "Enter the numerator N(s) and denominator D(s) of the open-loop transfer function G(s)H(s) = K·N(s)/D(s) as expanded polynomials (e.g. s^3 + 3s^2 + 2s) or as coefficients in descending powers of s (1, 3, 2, 0). Factored forms such as (s+1)(s+2) must be expanded first." },
        { q: "How are breakaway points found?", a: "From dK/ds = 0 with K = −D(s)/N(s), i.e. the real roots of N·D′ − N′·D = 0 that lie on a real-axis segment of the locus and give K > 0." },
        { q: "How is the stability range calculated?", a: "The jω-axis crossings are found by substituting s = jω into the characteristic equation and solving the real and imaginary parts (equivalent to the Routh–Hurwitz auxiliary equation). Pole locations are then tested between the critical gains." },
        { q: "Are the results exact?", a: "The centroid and asymptote angles are exact once the poles and zeros are known. Roots, break points, crossings and the plotted branches are computed numerically to about six significant figures; repeated roots are computed less precisely." },
      ]}>
      <Section title="How to use the root locus plotter">
        <Steps items={["Enter N(s) and D(s) – or click an example such as K/s(s+1)(s+2).", "Press Plot. Poles (×), zeros (○), break points, jω crossings and asymptotes are drawn automatically.", "Zoom with the buttons or mouse wheel, drag to pan, and hover to read coordinates.", "Move the gain slider (or type K) to see the closed-loop poles, the characteristic equation and the stability verdict. Download the plot as PNG."]} />
      </Section>
      <Section title="The root locus rules">
        <ol className="list-decimal pl-5 space-y-1.5">
          <li><b>Branches:</b> equal to max(n, m), where n = number of poles and m = number of zeros.</li>
          <li><b>Start and end:</b> branches start at open-loop poles (K = 0) and end at zeros or at infinity (K → ∞).</li>
          <li><b>Real axis:</b> a point on the real axis is on the locus if the number of real poles and zeros to its right is odd.</li>
          <li><b>Asymptotes:</b> n − m branches go to infinity along angles (2q + 1)·180° ÷ (n − m) from the centroid σ = (Σp − Σz) ÷ (n − m).</li>
          <li><b>Breakaway / break-in:</b> solutions of dK/ds = 0 on the real-axis locus.</li>
          <li><b>Departure / arrival angles:</b> θ = 180° − Σ∠(from other poles) + Σ∠(from zeros) at a complex pole (and the mirror rule at a complex zero).</li>
          <li><b>jω crossing:</b> from s = jω in the characteristic equation (or the Routh array).</li>
        </ol>
      </Section>
      <Section title="Validated example: G(s)H(s) = K / s(s+1)(s+2)">
        <Formula>Characteristic equation: s³ + 3s² + 2s + K = 0</Formula>
        <p>Poles 0, −1, −2; three asymptotes at 60°, 180° and 300° from the centroid σ = (0 − 1 − 2)/3 = <b>−1</b>. Breakaway: 3s² + 6s + 2 = 0 → s = <b>−0.4226</b> (K = 0.385). Routh array gives the jω crossing at s = ±<b>j√2 ≈ ±1.414j</b> for <b>K = 6</b>, so the closed loop is stable for <b>0 &lt; K &lt; 6</b>. The plotter reproduces all of these values.</p>
        <Note>The tool assumes negative feedback and K ≥ 0 (the 180° locus). Pole–zero cancellations are flagged because the cancelled pole stays fixed in the closed loop.</Note>
      </Section>
      <Section title="Who is it for?">
        <p>Electrical, electronics, instrumentation and mechanical engineering students studying control systems, GATE aspirants revising root locus, and teachers who want a quick visual. Also explore the <Link href="/tool/gate-da-mock-test" className="text-brand-orange font-semibold hover:underline">GATE DA Mock Test</Link> and the <Link href="/tool/vtu-cie-marks-calculator" className="text-brand-orange font-semibold hover:underline">VTU CIE Marks Calculator</Link>.</p>
      </Section>
    </ToolPageShell>
  );
}
