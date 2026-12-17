import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import TimestampConverter from "@/components/tools/dev/TimestampConverter";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "timestamp-converter";
const TITLE = "Timestamp Converter: Epoch Time to IST and UTC";
const DESC = "Free Unix timestamp converter: convert epoch seconds or milliseconds to IST, UTC, local or any time zone, and convert a date back to epoch. Auto-detects 10/13 digits, shows ISO 8601, relative time and the live current timestamp.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "Timestamp Converter – Epoch to IST and UTC by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";
const card = "p-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-zinc-900/40";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Developer tool · Epoch / Unix time" description={DESC} appCategory="DeveloperApplication"
      intro={<p><b>A Unix (epoch) timestamp is the number of seconds since 1 January 1970 00:00:00 UTC.</b> To get IST, add 5 hours 30 minutes to the UTC time – for example, <code>1700000000</code> is 14 Nov 2023, 22:13:20 UTC, which is 15 Nov 2023, 03:43:20 AM IST. Paste any 10-digit (seconds) or 13-digit (milliseconds) timestamp below.</p>}
      tool={<TimestampConverter />}
      faqs={[
        { q: "How do I convert epoch time to IST?", a: "Convert the timestamp to UTC (seconds × 1000 gives JavaScript milliseconds), then add 5 hours 30 minutes. India Standard Time (Asia/Kolkata) is UTC+05:30 all year with no daylight saving, so the offset never changes." },
        { q: "How do I know if a timestamp is in seconds or milliseconds?", a: "Current timestamps in seconds have 10 digits (e.g. 1765000000) and in milliseconds have 13 digits (e.g. 1765000000000). The converter auto-detects this; switch to Seconds or Milliseconds manually for very old or far-future dates." },
        { q: "What is the current Unix timestamp?", a: "The live counter at the top of the tool shows it in both seconds and milliseconds and updates every second, using your device clock." },
        { q: "Is a Unix timestamp the same in every time zone?", a: "Yes. An epoch value identifies a single instant worldwide; only its display changes with the time zone. 1700000000 is 22:13:20 UTC and 03:43:20 IST at the same moment." },
        { q: "What is the year 2038 problem?", a: "Systems that store seconds in a signed 32-bit integer overflow after 2147483647, i.e. 19 January 2038 03:14:07 UTC. JavaScript uses 64-bit floating-point milliseconds, so this tool handles dates far beyond 2038." },
        { q: "Can I enter negative timestamps?", a: "Yes. Negative values are dates before 1970, e.g. -86400 is 31 December 1969 00:00:00 UTC." },
        { q: "Why does Date → Epoch ask for a time zone?", a: "A wall-clock time like 10:00 means different instants in Delhi and London. Choose the zone the time belongs to; the tool uses your browser's time-zone database (Intl) to compute the exact offset, including daylight-saving changes." },
      ]}>
      <div className="grid md:grid-cols-3 gap-4">
        <div className={card}><div className="text-[12px] font-bold uppercase text-zinc-500">Epoch start</div><div className="mt-1 font-mono">0 = 1970-01-01T00:00:00Z</div></div>
        <div className={card}><div className="text-[12px] font-bold uppercase text-zinc-500">IST offset</div><div className="mt-1 font-mono">UTC + 05:30 (no DST)</div></div>
        <div className={card}><div className="text-[12px] font-bold uppercase text-zinc-500">32-bit limit</div><div className="mt-1 font-mono">2147483647 = 2038-01-19</div></div>
      </div>

      <Section title="How do I use this timestamp converter?">
        <Steps items={[
          "Paste a Unix timestamp into Epoch → Date. It is pre-filled with the current time.",
          "Leave unit on Auto-detect (10 digits = seconds, 13 digits = milliseconds) or force Seconds / Milliseconds.",
          "Read the result in IST, UTC, your local zone and any custom IANA zone, plus ISO 8601 and relative time.",
          "To go the other way, pick a date/time in Date → Epoch, choose the zone it belongs to, and copy the seconds or milliseconds.",
          "Use Copy on any row, or Reset all to start again.",
        ]} />
      </Section>

      <Section title="How is epoch time converted? (methodology)">
        <Formula>milliseconds = seconds × 1000<br />UTC date = new Date(milliseconds)<br />IST = UTC + 5 h 30 min</Formula>
        <p>The converter never hardcodes offsets except as a worked explanation. Each zone is formatted with the browser&apos;s <code>Intl.DateTimeFormat</code> and the IANA time-zone database, so daylight-saving rules for zones like America/New_York or Europe/London are applied automatically. For Date → Epoch, the chosen wall-clock time is first read as if it were UTC, the zone&apos;s offset at that instant is measured with Intl, and the offset is subtracted (re-checked once to handle DST boundaries).</p>
        <p>Valid range follows the ECMAScript specification: ±8.64 × 10<sup>15</sup> milliseconds (±100 million days) from the epoch. Anything outside is reported as out of range.</p>
      </Section>

      <Section title="Worked examples">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Timestamp</th><th className="py-2.5 px-4">UTC</th><th className="py-2.5 px-4">IST</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5 font-mono">
              <tr><td className="py-2 px-4">0</td><td className="py-2 px-4">1970-01-01 00:00:00</td><td className="py-2 px-4">1970-01-01 05:30:00</td></tr>
              <tr><td className="py-2 px-4">1000000000</td><td className="py-2 px-4">2001-09-09 01:46:40</td><td className="py-2 px-4">2001-09-09 07:16:40</td></tr>
              <tr><td className="py-2 px-4">1700000000</td><td className="py-2 px-4">2023-11-14 22:13:20</td><td className="py-2 px-4">2023-11-15 03:43:20</td></tr>
              <tr><td className="py-2 px-4">1700000000000 (ms)</td><td className="py-2 px-4">2023-11-14 22:13:20</td><td className="py-2 px-4">2023-11-15 03:43:20</td></tr>
              <tr><td className="py-2 px-4">2147483647</td><td className="py-2 px-4">2038-01-19 03:14:07</td><td className="py-2 px-4">2038-01-19 08:44:07</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="How do I get the current timestamp in code?">
        <Formula>
          JavaScript: Math.floor(Date.now() / 1000)<br />
          Python: int(time.time())<br />
          Java: System.currentTimeMillis() / 1000<br />
          MySQL: SELECT UNIX_TIMESTAMP();<br />
          Bash: date +%s
        </Formula>
        <p>Try the JavaScript line yourself in the <Link href="/tool/javascript-online-compiler" className={a}>JavaScript online compiler</Link>, or practise <code>FROM_UNIXTIME</code>-style queries in the <Link href="/tool/sql-online-compiler" className={a}>SQL online compiler</Link>.</p>
      </Section>

      <Section title="Limitations">
        <Note>Results rely on your browser&apos;s clock and time-zone data. Leap seconds are not counted (Unix time ignores them). Historical offsets before standard time zones existed (e.g. pre-1906 India) follow the IANA database&apos;s local-mean-time values. A wall-clock time that falls in a DST gap does not exist and is shifted to the nearest valid instant.</Note>
      </Section>

      <Section title="Related tools">
        <p>Write large numbers out with <Link href="/tool/number-to-words" className={a}>Number to Words</Link>, or test code in the <Link href="/tool/javascript-online-compiler" className={a}>JavaScript compiler</Link>.</p>
      </Section>

      <Sources reviewed="December 2026" items={[
        { label: "ECMAScript specification – Time Values and Time Range", href: "https://tc39.es/ecma262/#sec-time-values-and-time-range" },
        { label: "MDN – Intl.DateTimeFormat", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat" },
        { label: "IANA Time Zone Database", href: "https://www.iana.org/time-zones" },
      ]} />
    </ToolPageShell>
  );
}
