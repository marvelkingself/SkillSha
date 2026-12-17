import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import StockAverage from "@/components/tools/finance/StockAverage";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "stock-average-calculator";
const TITLE = "Stock Average Calculator: Find Your True Buy Price";
const DESC = "Free stock average calculator: add every purchase, include brokerage and charges, and get your weighted average buy price, total investment, profit or loss at the current price, and how many shares to buy to reach a target average.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Stock Average Calculator by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Finance · Investing" description={DESC} appCategory="FinanceApplication"
      intro={<p><b>Your average stock price is total amount invested divided by total shares bought</b> – not the simple average of your buy prices. Buy 100 shares at ₹500 and 50 at ₹440 and your true average is ₹480, not ₹470. Add each purchase below, optionally include charges, and see your average, profit or loss, and how many shares you need to reach a target average.</p>}
      tool={<StockAverage />}
      faqs={[
        { q: "How do I calculate the average price of a stock?", a: "Multiply each purchase's quantity by its price, add them up (plus charges if you want), and divide by the total number of shares. Example: (100 × ₹500 + 50 × ₹440) ÷ 150 = ₹480." },
        { q: "Why is my average not the simple average of my buy prices?", a: "Because you bought different quantities. A simple average treats each purchase equally; a weighted average gives larger purchases more weight, which is how brokers compute your holding cost." },
        { q: "Should brokerage and taxes be included in the average?", a: "Including charges (brokerage, STT, exchange fees, GST, stamp duty, DP charges) gives your true break-even price. Tick 'Include brokerage & charges' and enter the amounts from your contract note. Brokers may show the average without some charges." },
        { q: "How many shares should I buy to lower my average?", a: "Use x = Q × (A − T) ÷ (T − P), where Q is your current quantity, A your current average, T your target and P the buy price. With 150 shares at ₹480, reaching ₹460 by buying at ₹420 needs 75 shares." },
        { q: "Why does the solver say my target is impossible?", a: "To lower your average to T, you must buy below T; to raise it, you must buy above T. If the buy price is on the wrong side of the target, or equal to it, no finite quantity can reach the target." },
        { q: "Does this calculator fetch live share prices?", a: "No. It never fetches market data. Type the current price from your broker app to see profit or loss." },
        { q: "Is averaging down a good strategy?", a: "This tool only does arithmetic and is not investment advice. Averaging down increases your exposure to a falling stock; consider the company's fundamentals and your risk limits, or speak to a SEBI-registered adviser." },
      ]}>
      <Note>For calculation and education only – not investment advice. No live prices, no account linking; everything is calculated in your browser.</Note>

      <Section title="What is the stock average formula?">
        <Formula>Average price = (Σ quantity × price + Σ charges) ÷ Σ quantity</Formula>
        <Formula>P/L = current price × total quantity − total investment;  P/L % = P/L ÷ total investment × 100</Formula>
        <Formula>Shares to reach target T at price P:  x = Q × (A − T) ÷ (T − P)</Formula>
        <p>The solver comes from setting (Q·A + x·P) ÷ (Q + x) = T and solving for x. It only works when P &lt; T &lt; A (averaging down) or A &lt; T &lt; P (averaging up).</p>
      </Section>

      <Section title="How do I use the stock average calculator?">
        <Steps items={["Optionally type the stock symbol – it only labels your summary.", "Enter the quantity and buy price of each purchase; add rows as needed.", "Tick 'Include brokerage & charges' to add charges per purchase.", "Type the current market price to see unrealised profit or loss.", "Enter a target average and a buy price to see how many more shares you need; copy the summary or reset."]} />
      </Section>

      <Section title="Worked example: averaging down from ₹480 to ₹460">
        <div className="grid sm:grid-cols-3 gap-3">
          <div className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4"><b>1. Holdings</b><p className="text-[14px] mt-1">100 × ₹500 = ₹50,000; 50 × ₹440 = ₹22,000. Total ₹72,000 for 150 shares → average <b>₹480</b>.</p></div>
          <div className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4"><b>2. Current price ₹460</b><p className="text-[14px] mt-1">Value 150 × 460 = ₹69,000. Loss = ₹3,000 = <b>−4.17%</b>.</p></div>
          <div className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4"><b>3. Target ₹460, buy at ₹420</b><p className="text-[14px] mt-1">x = 150 × (480 − 460) ÷ (460 − 420) = <b>75 shares</b> (₹31,500). Check: ₹1,03,500 ÷ 225 = ₹460.</p></div>
        </div>
      </Section>

      <Section title="When is a target average impossible?">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Buy price above target while averaging down</b> (e.g. average ₹480, target ₹460, buy at ₹470) – every purchase stays above ₹460.</li>
          <li><b>Buy price equal to target</b> – the average only approaches the target, needing infinitely many shares.</li>
          <li><b>Target already equals your average</b> – no purchase needed.</li>
        </ul>
      </Section>

      <Section title="What are the limitations?">
        <p>Sales, bonuses, splits and rights issues are not adjusted – after a 1:2 split, double your quantity and halve your price. Taxes on selling (capital gains) and dividends are not included. Charges on a future purchase in the solver are ignored.</p>
      </Section>

      <Section title="Related tools">
        <p>Work out percentages with the <Link href="/tool/marks-percentage-calculator" className={a}>percentage calculator</Link>, plan income with the <Link href="/tool/salary-hike-calculator" className={a}>salary hike calculator</Link>, or write amounts out with <Link href="/tool/number-to-words" className={a}>number to words</Link>.</p>
      </Section>
      <Sources reviewed="December 2026" items={[
        { label: "SEBI Investor Education (official)", href: "https://investor.sebi.gov.in/" },
        { label: "NSE – charges and investor resources", href: "https://www.nseindia.com/" },
      ]} />
    </ToolPageShell>
  );
}
