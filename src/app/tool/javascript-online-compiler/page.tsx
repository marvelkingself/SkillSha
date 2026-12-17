import Link from "next/link";
import ToolPageShell, { Section, Steps, Note, Formula, Sources } from "@/components/tools/shared/ToolPageShell";
import JsCompiler from "@/components/tools/dev/JsCompiler";
import { toolMetadata } from "@/lib/tools/meta";

const SLUG = "javascript-online-compiler";
const TITLE = "JavaScript Online Compiler: Run JS Code and See the Output";
const DESC = "Free JavaScript online compiler: write and run JS in your browser and see console.log output instantly. Syntax highlighting, autocomplete, 11 sample programs, error messages, async/await support and a secure sandbox. No sign-up.";
export const metadata = toolMetadata(SLUG, TITLE, DESC, "JavaScript Online Compiler by Skillsha");
const a = "text-brand-orange font-semibold hover:underline";

export default function Page() {
  return (
    <ToolPageShell slug={SLUG} title={TITLE} badge="Developer tool · Runs in your browser" description={DESC} appCategory="DeveloperApplication"
      intro={<p><b>Type JavaScript in the editor and press Run (or Ctrl/⌘ + Enter) – the output of <code>console.log</code> appears instantly on the right.</b> Code runs in a locked-down sandbox inside your own browser, so nothing is uploaded to a server. It supports modern ES2015+ syntax, top-level <code>await</code>, promises and timers, but not Node.js modules.</p>}
      tool={<JsCompiler />}
      faqs={[
        { q: "How do I run JavaScript code online?", a: "Write or paste your code in the editor and click Run or press Ctrl + Enter (⌘ + Enter on Mac). Everything printed with console.log, console.warn, console.error or console.table shows in the output panel along with any errors." },
        { q: "Is this a real JavaScript compiler?", a: "JavaScript is normally interpreted and JIT-compiled by the browser's engine (V8 in Chrome/Edge, SpiderMonkey in Firefox, JavaScriptCore in Safari). This tool hands your code to that same engine, so the output is exactly what real browser JavaScript produces." },
        { q: "Can I use Node.js features like require, fs or process?", a: "No. Only browser JavaScript runs here. Node-only APIs such as require, fs, path, process and Buffer are not available, and network requests (fetch) are blocked by the sandbox's security policy." },
        { q: "Why did my code stop with a timeout error?", a: "Each run has a 3-second limit. If code is still running – often an infinite loop such as while(true) or a loop whose counter never changes – the sandbox is destroyed and a timeout error is shown." },
        { q: "Does it support async/await and promises?", a: "Yes. Promises, async functions, setTimeout and top-level await all work. Async output that arrives within the 3-second window is displayed; unhandled promise rejections are reported as errors." },
        { q: "Is it safe to run code here?", a: "Code executes in a freshly created iframe with sandbox=\"allow-scripts\" and no same-origin access, plus a Content-Security-Policy of default-src 'none'. It cannot read this page, your cookies or local storage, or make network requests. The iframe is removed after every run." },
        { q: "Is my code saved?", a: "Your last 20 runs are kept in the Execution history for this browser tab only. Use Download .js to save a file permanently." },
        { q: "Why does console.log of an object look different from Chrome DevTools?", a: "Output is converted to text in the sandbox, so objects print in a compact Node-like form (for example { a: 1, b: [ 1, 2 ] }) instead of an expandable tree. Circular references are shown as [Circular]." },
      ]}>
      <Section title="How do I use the JavaScript online compiler?">
        <Steps items={[
          "Write code in the editor, or pick one of the 11 programs from Load sample.",
          "Press ▶ Run or Ctrl/⌘ + Enter.",
          "Read logs, warnings (amber) and errors (red, with line number) in the Console output panel.",
          "Click any entry in Execution history to bring back earlier code.",
          "Copy, Download .js, Clear code or Reset when you are done. Toggle the dark/light theme anytime.",
        ]} />
        <div className="grid sm:grid-cols-2 gap-3 text-[14px]">
          {[["Ctrl/⌘ + Enter", "Run code"], ["Tab / Shift + Tab", "Indent / outdent (works on selections)"], ["↑ ↓ then Tab/Enter", "Pick an autocomplete suggestion"], ["Esc", "Close suggestions"]].map(([k, v]) => (
            <div key={k} className="flex items-center gap-3 p-3 rounded-xl border border-zinc-200 dark:border-white/10"><kbd className="font-mono text-[12px] px-2 py-1 rounded bg-zinc-100 dark:bg-white/10">{k}</kbd><span>{v}</span></div>
          ))}
        </div>
      </Section>

      <Section title="How does the code run? (methodology)">
        <p>On every run the page creates a brand-new hidden <code>&lt;iframe sandbox=&quot;allow-scripts&quot;&gt;</code> whose document carries the policy <code>default-src &apos;none&apos;; script-src &apos;unsafe-inline&apos;</code>. A small runner replaces <code>console.log/info/warn/error/table</code>, listens for uncaught errors and unhandled promise rejections, and sends each message back with <code>postMessage</code>. The parent page accepts messages only from that exact iframe window and a per-run random token.</p>
        <p>Your code is placed in an ES module script, which is why top-level <code>await</code> works and variables are block-scoped to the run. If the module has not finished within 3 seconds the iframe is deleted, stopping all its timers.</p>
        <Formula>Editor → new sandboxed iframe (srcdoc + CSP) → browser JS engine → postMessage → Console output</Formula>
      </Section>

      <Section title="Worked examples">
        <p><b>Example 1 – array methods.</b></p>
        <Formula>const marks = [72, 88, 95, 61];<br />console.log(marks.filter(m =&gt; m &gt;= 75).map(m =&gt; m + 2));</Formula>
        <p>Output: <code>[ 90, 97 ]</code> – <code>filter</code> keeps 88 and 95, <code>map</code> adds 2 to each.</p>
        <p><b>Example 2 – event-loop order.</b></p>
        <Formula>console.log(&quot;A&quot;);<br />setTimeout(() =&gt; console.log(&quot;B&quot;), 0);<br />Promise.resolve().then(() =&gt; console.log(&quot;C&quot;));<br />console.log(&quot;D&quot;);</Formula>
        <p>Output: <code>A, D, C, B</code> – synchronous code first, then microtasks (promises), then macrotasks (timers).</p>
        <p><b>Example 3 – an error.</b> <code>console.log(total)</code> without declaring <code>total</code> prints <code>Uncaught ReferenceError: total is not defined (line 1)</code>.</p>
      </Section>

      <Section title="What is the difference between JavaScript in the browser and Node.js?">
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-white/10">
          <table className="w-full text-[14px] text-left">
            <thead className="bg-zinc-50 dark:bg-white/5"><tr><th className="py-2.5 px-4">Feature</th><th className="py-2.5 px-4">This compiler (browser)</th><th className="py-2.5 px-4">Node.js</th></tr></thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
              {[["Language (ES2015+, classes, async)", "Yes", "Yes"], ["console.log / table", "Yes", "Yes"], ["setTimeout, Promise, Map/Set, JSON, Math", "Yes", "Yes"], ["require / import of npm packages", "No", "Yes"], ["fs, path, process, Buffer", "No", "Yes"], ["fetch / network", "Blocked by sandbox", "Yes"]].map(([f, b, n]) => (
                <tr key={f}><td className="py-2 px-4 font-semibold">{f}</td><td className="py-2 px-4">{b}</td><td className="py-2 px-4">{n}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Limitations">
        <Note>Browser JavaScript only – no Node APIs, npm packages, DOM rendering or network access. Each run is limited to 3 seconds; async output after that is discarded. A tight synchronous infinite loop may briefly freeze the tab in some browsers before the sandbox is removed. Output is text-only (no expandable object trees) and capped at 2,000 lines. TypeScript and JSX are not compiled.</Note>
      </Section>

      <Section title="Related tools">
        <p>Practise queries in the <Link href="/tool/sql-online-compiler" className={a}>SQL online compiler</Link>, convert <code>Date.now()</code> values with the <Link href="/tool/timestamp-converter" className={a}>Timestamp Converter</Link>, or test yourself with the <Link href="/tool/prompt-engineering-quiz" className={a}>prompt engineering quiz</Link>.</p>
      </Section>

      <Sources reviewed="December 2026" items={[
        { label: "MDN – <iframe> sandbox attribute", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe#sandbox" },
        { label: "MDN – Content Security Policy (CSP)", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP" },
        { label: "MDN – Window.postMessage()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage" },
        { label: "ECMAScript language specification (TC39)", href: "https://tc39.es/ecma262/" },
      ]} />
    </ToolPageShell>
  );
}
