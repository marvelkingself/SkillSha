"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

/* ---------------- samples ---------------- */
const SAMPLES: { name: string; code: string }[] = [
  { name: "Hello World", code: `console.log("Hello, World!");\nconsole.log("Welcome to the Skillsha JavaScript compiler");` },
  { name: "Variables & types", code: `const name = "Asha";\nlet age = 21;\nconst isStudent = true;\nconst marks = [88, 92, 79];\nconst nothing = null;\nlet notSet;\n\nconsole.log(typeof name, typeof age, typeof isStudent);\nconsole.log(typeof marks, Array.isArray(marks));\nconsole.log(typeof nothing, typeof notSet);\nconsole.log(typeof 10n, typeof Symbol("id"));` },
  { name: "Conditionals", code: `const score = 74;\n\nif (score >= 90) {\n  console.log("Grade: O");\n} else if (score >= 75) {\n  console.log("Grade: A");\n} else if (score >= 60) {\n  console.log("Grade: B");\n} else {\n  console.log("Grade: C");\n}\n\nconst day = "sat";\nswitch (day) {\n  case "sat":\n  case "sun":\n    console.log("Weekend");\n    break;\n  default:\n    console.log("Weekday");\n}\n\nconsole.log(score > 40 ? "Pass" : "Fail");` },
  { name: "Loops", code: `for (let i = 1; i <= 5; i++) {\n  console.log("5 x " + i + " = " + 5 * i);\n}\n\nlet n = 3;\nwhile (n > 0) {\n  console.log("Countdown:", n);\n  n--;\n}\n\nfor (const ch of "JS") console.log(ch);\n\nconst user = { id: 1, role: "admin" };\nfor (const key in user) console.log(key, "=>", user[key]);` },
  { name: "Functions", code: `function add(a, b) {\n  return a + b;\n}\n\nconst square = (x) => x * x;\n\nfunction greet(name = "Guest") {\n  return \`Hello, \${name}!\`;\n}\n\nfunction factorial(n) {\n  return n <= 1 ? 1 : n * factorial(n - 1);\n}\n\nconsole.log(add(2, 3));\nconsole.log(square(9));\nconsole.log(greet(), greet("Ravi"));\nconsole.log("5! =", factorial(5));` },
  { name: "Arrays", code: `const fruits = ["apple", "banana"];\nfruits.push("mango");\nfruits.unshift("kiwi");\nconsole.log(fruits, fruits.length);\n\nconsole.log(fruits.indexOf("banana"));\nconsole.log(fruits.includes("grape"));\nconsole.log(fruits.slice(1, 3));\n\nconst removed = fruits.splice(1, 1);\nconsole.log("removed:", removed, "now:", fruits);\nconsole.log([3, 1, 2].sort(), [1, [2, [3]]].flat(2));` },
  { name: "Objects", code: `const student = {\n  name: "Meera",\n  branch: "CSE",\n  cgpa: 8.6,\n  greet() {\n    return "Hi, I am " + this.name;\n  },\n};\n\nconsole.log(student.greet());\nstudent.year = 3;\nconsole.log(Object.keys(student));\nconsole.log(Object.entries({ a: 1, b: 2 }));\n\nconst copy = { ...student, cgpa: 9.1 };\nconsole.log(copy.cgpa, student.cgpa);\nconsole.table([{ name: "Meera", cgpa: 8.6 }, { name: "Arjun", cgpa: 7.9 }]);` },
  { name: "Array methods", code: `const nums = [1, 2, 3, 4, 5, 6];\n\nconsole.log(nums.map((n) => n * 2));\nconsole.log(nums.filter((n) => n % 2 === 0));\nconsole.log(nums.reduce((sum, n) => sum + n, 0));\nconsole.log(nums.find((n) => n > 3));\nconsole.log(nums.some((n) => n > 5), nums.every((n) => n > 0));\n\nconst people = [{ name: "A", age: 30 }, { name: "B", age: 22 }];\nconsole.log(people.sort((x, y) => x.age - y.age).map((p) => p.name).join(", "));` },
  { name: "String methods", code: `const s = "  JavaScript is Fun  ";\n\nconsole.log(s.trim());\nconsole.log(s.toUpperCase(), s.toLowerCase());\nconsole.log(s.includes("Fun"), s.trim().startsWith("Java"));\nconsole.log(s.trim().split(" "));\nconsole.log("abc".repeat(3), "5".padStart(3, "0"));\nconsole.log("a-b-c".replaceAll("-", "+"));\nconsole.log([..."hello"].reverse().join(""));` },
  { name: "ES6 features", code: `const [first, , third = 0] = [10, 20];\nconst { x, y: renamed = 5 } = { x: 1 };\nconsole.log(first, third, x, renamed);\n\nconst merged = [...[1, 2], ...[3]];\nconsole.log(merged);\n\nclass Animal {\n  constructor(name) { this.name = name; }\n  speak() { return \`\${this.name} makes a sound\`; }\n}\nclass Dog extends Animal {\n  speak() { return \`\${this.name} barks\`; }\n}\nconsole.log(new Dog("Tommy").speak());\n\nconst map = new Map([["a", 1]]);\nconst set = new Set([1, 1, 2]);\nconsole.log(map, set);\nconsole.log(null ?? "default", ({}).missing?.deep);` },
  { name: "Promises & async/await", code: `const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));\n\nconsole.log("Start");\n\nwait(300, "Promise resolved").then((v) => console.log(v));\n\nasync function main() {\n  const a = await wait(500, "first");\n  const b = await wait(200, "second");\n  console.log("Awaited:", a, b);\n  const all = await Promise.all([wait(100, 1), wait(150, 2)]);\n  console.log("Promise.all:", all);\n  try {\n    await Promise.reject(new Error("Something failed"));\n  } catch (e) {\n    console.error("Caught:", e.message);\n  }\n}\n\nmain();\nconsole.log("End (runs before async results)");` },
];

const KEYWORDS = ["async", "await", "break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "finally", "for", "function", "if", "import", "in", "instanceof", "let", "new", "of", "return", "static", "super", "switch", "this", "throw", "try", "typeof", "var", "void", "while", "yield", "true", "false", "null", "undefined"];
const BUILTINS = ["console", "log", "error", "warn", "info", "table", "Math", "JSON", "Object", "Array", "String", "Number", "Boolean", "Promise", "Map", "Set", "Date", "RegExp", "Error", "Symbol", "BigInt", "parseInt", "parseFloat", "setTimeout", "setInterval", "clearTimeout", "length", "push", "pop", "map", "filter", "reduce", "forEach", "find", "includes", "indexOf", "slice", "splice", "join", "split", "keys", "values", "entries", "stringify", "parse", "then", "resolve", "reject", "toFixed", "toUpperCase", "toLowerCase", "trim", "replace", "replaceAll", "startsWith", "endsWith", "floor", "ceil", "round", "random", "max", "min"];

const TIMEOUT_MS = 3000;
const PAIRS: Record<string, string> = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" };

/* ---------------- highlighting ---------------- */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const KW_SET = new Set(KEYWORDS);
const TOKEN_RE = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?n?\b|\b0x[\da-f]+\b)|([A-Za-z_$][\w$]*)/gi;

function highlight(code: string, dark: boolean) {
  const c = dark
    ? { com: "#6b7280", str: "#86efac", num: "#fbbf24", kw: "#c084fc", fn: "#60a5fa" }
    : { com: "#9ca3af", str: "#15803d", num: "#b45309", kw: "#7c3aed", fn: "#2563eb" };
  let out = "";
  let last = 0;
  for (const m of code.matchAll(TOKEN_RE)) {
    const i = m.index ?? 0;
    out += esc(code.slice(last, i));
    const t = m[0];
    let color = "";
    if (m[1]) color = c.com;
    else if (m[2]) color = c.str;
    else if (m[3]) color = c.num;
    else if (m[4]) {
      if (KW_SET.has(t)) color = c.kw;
      else if (code[i + t.length] === "(") color = c.fn;
    }
    out += color ? `<span style="color:${color}">${esc(t)}</span>` : esc(t);
    last = i + t.length;
  }
  return out + esc(code.slice(last)) + "\n";
}

/* ---------------- sandbox document ---------------- */
function buildSrcdoc(code: string, token: string) {
  const runner = `
(function(){
  var T=${JSON.stringify(token)};
  function send(kind,text){ try{ parent.postMessage({__sk:T,kind:kind,text:text},"*"); }catch(e){} }
  function fmt(v,depth,seen){
    depth=depth||0; seen=seen||[];
    var t=typeof v;
    if(v===null) return "null";
    if(t==="undefined") return "undefined";
    if(t==="string") return depth?JSON.stringify(v):v;
    if(t==="number"||t==="boolean") return String(v);
    if(t==="bigint") return v+"n";
    if(t==="symbol") return v.toString();
    if(t==="function") return "[Function: "+(v.name||"anonymous")+"]";
    if(v instanceof Error) return (v.name||"Error")+": "+v.message;
    if(seen.indexOf(v)>=0) return "[Circular]";
    if(depth>4) return Array.isArray(v)?"[Array]":"[Object]";
    seen=seen.concat([v]);
    if(v instanceof Date) return isNaN(v)?"Invalid Date":v.toISOString();
    if(v instanceof RegExp) return String(v);
    if(v instanceof Promise) return "Promise { <pending> }";
    if(v instanceof Map){ var a=[]; v.forEach(function(val,k){a.push(fmt(k,depth+1,seen)+" => "+fmt(val,depth+1,seen));}); return "Map("+v.size+") { "+a.join(", ")+" }"; }
    if(v instanceof Set){ var b=[]; v.forEach(function(val){b.push(fmt(val,depth+1,seen));}); return "Set("+v.size+") { "+b.join(", ")+" }"; }
    if(Array.isArray(v)) return "[ "+v.map(function(x){return fmt(x,depth+1,seen);}).join(", ")+" ]";
    var keys=Object.keys(v); var ctor=v.constructor&&v.constructor.name&&v.constructor.name!=="Object"?v.constructor.name+" ":"";
    if(!keys.length) return ctor+"{}";
    return ctor+"{ "+keys.map(function(k){var val; try{val=v[k];}catch(e){val="[Getter]";} return k+": "+fmt(val,depth+1,seen);}).join(", ")+" }";
  }
  function join(args){ return Array.prototype.map.call(args,function(a){return fmt(a);}).join(" "); }
  function table(data){
    if(data===null||typeof data!=="object") return fmt(data);
    var rows=Object.keys(data); var cols=[]; var hasVal=false;
    rows.forEach(function(r){ var row=data[r]; if(row!==null&&typeof row==="object"){ Object.keys(row).forEach(function(c){ if(cols.indexOf(c)<0) cols.push(c); }); } else hasVal=true; });
    var head=["(index)"].concat(cols); if(hasVal) head.push("Value");
    var body=rows.map(function(r){ var row=data[r]; var line=[r]; cols.forEach(function(c){ line.push(row!==null&&typeof row==="object"&&c in row?fmt(row[c],1):""); }); if(hasVal) line.push(row!==null&&typeof row==="object"?"":fmt(row,1)); return line; });
    var all=[head].concat(body); var w=head.map(function(_,i){ return Math.max.apply(null,all.map(function(l){return String(l[i]).length;})); });
    var sep="+"+w.map(function(n){return "-".repeat(n+2);}).join("+")+"+";
    function ln(l){ return "| "+l.map(function(c,i){return String(c).padEnd(w[i]);}).join(" | ")+" |"; }
    return [sep,ln(head),sep].concat(body.map(ln)).concat([sep]).join("\\n");
  }
  ["log","info","warn","error","debug"].forEach(function(k){ console[k]=function(){ send(k==="debug"?"log":k,join(arguments)); }; });
  console.table=function(d){ send("log",table(d)); };
  window.addEventListener("error",function(e){ var m=e.error?(e.error.name+": "+e.error.message):e.message; send("error-uncaught",m+(e.lineno?" (line "+e.lineno+")":"")); e.preventDefault(); });
  window.addEventListener("unhandledrejection",function(e){ send("error","Uncaught (in promise) "+fmt(e.reason)); e.preventDefault(); });
  window.__skDone=function(){ send("sync-done",""); };
})();`;
  const safe = code.replace(/<\/script/gi, "<\\/script");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'"></head><body><script>${runner.replace(/\n/g, " ")}</script><script type="module">${safe}\n;window.__skDone();</script></body></html>`;
}

/* ---------------- types ---------------- */
type Line = { kind: "log" | "info" | "warn" | "error" | "system"; text: string };
type HistoryItem = { id: number; at: string; code: string; status: "ok" | "error" | "timeout"; ms: number; lines: number };

const DEFAULT_CODE = SAMPLES[0].code;

export default function JsCompiler() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [dark, setDark] = useState(true);
  const [out, setOut] = useState<Line[]>([]);
  const [running, setRunning] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [sugg, setSugg] = useState<{ items: string[]; idx: number; word: string } | null>(null);
  const [scroll, setScroll] = useState({ top: 0, left: 0 });
  const [copied, setCopied] = useState(false);

  const taRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const runRef = useRef<{ frame: HTMLIFrameElement; token: string; timer: ReturnType<typeof setTimeout>; start: number; code: string; syncDone: boolean; error: boolean; count: number } | null>(null);
  const idRef = useRef(0);

  const lineCount = useMemo(() => code.split("\n").length, [code]);
  const html = useMemo(() => highlight(code, dark), [code, dark]);

  const finish = useCallback((status: "ok" | "error" | "timeout") => {
    const r = runRef.current;
    if (!r) return;
    clearTimeout(r.timer);
    r.frame.remove();
    runRef.current = null;
    setRunning(false);
    const ms = Math.round(performance.now() - r.start);
    if (status === "timeout") setOut((o) => [...o, { kind: "error", text: `Timeout: execution stopped after ${TIMEOUT_MS / 1000} seconds (possible infinite loop or long-running code).` }]);
    else setOut((o) => [...o, { kind: "system", text: `Finished in ${ms} ms${r.count === 0 && status === "ok" ? " · no output (use console.log to print values)" : ""}` }]);
    idRef.current += 1;
    const item: HistoryItem = { id: idRef.current, at: new Date().toLocaleTimeString(), code: r.code, status, ms, lines: r.count };
    setHistory((h) => [item, ...h].slice(0, 20));
  }, []);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const r = runRef.current;
      if (!r || e.source !== r.frame.contentWindow) return;
      const d = e.data as { __sk?: string; kind?: string; text?: string };
      if (!d || d.__sk !== r.token) return;
      if (d.kind === "sync-done") {
        r.syncDone = true;
        // keep the frame alive for async output until the time budget, but end early when nothing is pending is impossible to detect; wait briefly
        clearTimeout(r.timer);
        const remaining = Math.max(0, TIMEOUT_MS - (performance.now() - r.start));
        r.timer = setTimeout(() => finish(r.error ? "error" : "ok"), Math.min(remaining, 2000));
        return;
      }
      const text = String(d.text ?? "");
      if (d.kind === "error-uncaught") {
        r.error = true; r.count++;
        setOut((o) => [...o, { kind: "error", text: "Uncaught " + text }]);
        if (!r.syncDone) finish("error");
        return;
      }
      if (d.kind === "error") r.error = true;
      r.count++;
      const kind = (["log", "info", "warn", "error"].includes(d.kind ?? "") ? d.kind : "log") as Line["kind"];
      setOut((o) => (o.length > 2000 ? o : [...o, { kind, text }]));
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [finish]);

  useEffect(() => () => { if (runRef.current) { clearTimeout(runRef.current.timer); runRef.current.frame.remove(); } }, []);

  const run = useCallback(() => {
    if (runRef.current) { clearTimeout(runRef.current.timer); runRef.current.frame.remove(); runRef.current = null; }
    setOut([]);
    setRunning(true);
    const token = Math.random().toString(36).slice(2) + Date.now().toString(36);
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.title = "JavaScript sandbox";
    frame.style.display = "none";
    const timer = setTimeout(() => finish("timeout"), TIMEOUT_MS);
    runRef.current = { frame, token, timer, start: performance.now(), code, syncDone: false, error: false, count: 0 };
    frame.srcdoc = buildSrcdoc(code, token);
    hostRef.current?.appendChild(frame);
  }, [code, finish]);

  /* ---------- editor helpers ---------- */
  const applyEdit = (value: string, selStart: number, selEnd = selStart) => {
    setCode(value);
    requestAnimationFrame(() => { const ta = taRef.current; if (ta) { ta.selectionStart = selStart; ta.selectionEnd = selEnd; } });
  };

  const updateSugg = (value: string, caret: number) => {
    const m = value.slice(0, caret).match(/[A-Za-z_$][\w$]*$/);
    if (!m || m[0].length < 2) { setSugg(null); return; }
    const w = m[0];
    const idents = new Set<string>([...KEYWORDS, ...BUILTINS]);
    for (const x of value.matchAll(/[A-Za-z_$][\w$]{2,}/g)) idents.add(x[0]);
    const items = [...idents].filter((s) => s.startsWith(w) && s !== w).sort((a, b) => a.length - b.length).slice(0, 6);
    setSugg(items.length ? { items, idx: 0, word: w } : null);
  };

  const accept = (s: string) => {
    const ta = taRef.current; if (!ta || !sugg) return;
    const p = ta.selectionStart;
    const start = p - sugg.word.length;
    applyEdit(code.slice(0, start) + s + code.slice(p), start + s.length);
    setSugg(null);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const ta = e.currentTarget;
    const { selectionStart: s, selectionEnd: en, value: v } = ta;
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); setSugg(null); run(); return; }
    if (sugg) {
      if (e.key === "ArrowDown") { e.preventDefault(); setSugg({ ...sugg, idx: (sugg.idx + 1) % sugg.items.length }); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); setSugg({ ...sugg, idx: (sugg.idx - 1 + sugg.items.length) % sugg.items.length }); return; }
      if (e.key === "Tab" || e.key === "Enter") { e.preventDefault(); accept(sugg.items[sugg.idx]); return; }
      if (e.key === "Escape") { e.preventDefault(); setSugg(null); return; }
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const ls = v.lastIndexOf("\n", s - 1) + 1;
      if (s !== en && v.slice(s, en).includes("\n")) {
        const block = v.slice(ls, en);
        const next = e.shiftKey ? block.replace(/^ {1,2}/gm, "") : block.replace(/^/gm, "  ");
        applyEdit(v.slice(0, ls) + next + v.slice(en), ls, ls + next.length);
      } else if (e.shiftKey) {
        const rm = v.slice(ls, ls + 2).match(/^ {1,2}/)?.[0].length ?? 0;
        applyEdit(v.slice(0, ls) + v.slice(ls + rm), Math.max(ls, s - rm));
      } else applyEdit(v.slice(0, s) + "  " + v.slice(en), s + 2);
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const ls = v.lastIndexOf("\n", s - 1) + 1;
      const indent = v.slice(ls, s).match(/^\s*/)?.[0] ?? "";
      const prev = v[s - 1]; const nxt = v[s];
      if ((prev === "{" && nxt === "}") || (prev === "[" && nxt === "]") || (prev === "(" && nxt === ")")) {
        const ins = "\n" + indent + "  " + "\n" + indent;
        applyEdit(v.slice(0, s) + ins + v.slice(en), s + indent.length + 3);
      } else {
        const extra = /[{[(]$/.test(v.slice(ls, s).trimEnd()) ? "  " : "";
        applyEdit(v.slice(0, s) + "\n" + indent + extra + v.slice(en), s + 1 + indent.length + extra.length);
      }
      return;
    }
    if (PAIRS[e.key] && !e.ctrlKey && !e.metaKey) {
      const isQuote = e.key === '"' || e.key === "'" || e.key === "`";
      if (isQuote && v[s] === e.key && s === en) { e.preventDefault(); applyEdit(v, s + 1); return; }
      if (isQuote && s === en && /[\w$]/.test(v[s - 1] ?? "")) return;
      e.preventDefault();
      applyEdit(v.slice(0, s) + e.key + v.slice(s, en) + PAIRS[e.key] + v.slice(en), s + 1, en + 1);
      return;
    }
    if ((e.key === ")" || e.key === "]" || e.key === "}") && v[s] === e.key && s === en) { e.preventDefault(); applyEdit(v, s + 1); return; }
    if (e.key === "Backspace" && s === en && s > 0 && PAIRS[v[s - 1]] === v[s]) { e.preventDefault(); applyEdit(v.slice(0, s - 1) + v.slice(s + 1), s - 1); }
  };

  const onScroll = () => {
    const ta = taRef.current; if (!ta) return;
    if (preRef.current) { preRef.current.scrollTop = ta.scrollTop; preRef.current.scrollLeft = ta.scrollLeft; }
    if (gutterRef.current) gutterRef.current.scrollTop = ta.scrollTop;
    setScroll({ top: ta.scrollTop, left: ta.scrollLeft });
  };

  const caretPos = (() => {
    const ta = taRef.current; if (!ta || !sugg) return null;
    const before = code.slice(0, ta.selectionStart).split("\n");
    return { line: before.length, col: before[before.length - 1].length - sugg.word.length };
  })();

  const copy = () => navigator.clipboard?.writeText(code).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1200); });
  const download = () => {
    const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    const a = document.createElement("a"); a.href = url; a.download = "skillsha-script.js"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const reset = () => { if (runRef.current) finish("error"); setCode(DEFAULT_CODE); setOut([]); setHistory([]); setSugg(null); };

  const theme = dark
    ? { wrap: "bg-[#0d1117] border-white/10", text: "text-zinc-100", gutter: "bg-[#0b0f14] text-zinc-600", caret: "caret-white", bar: "bg-[#161b22] border-white/10 text-zinc-300" }
    : { wrap: "bg-white border-zinc-200", text: "text-zinc-900", gutter: "bg-zinc-50 text-zinc-400", caret: "caret-zinc-900", bar: "bg-zinc-50 border-zinc-200 text-zinc-700" };
  const outColor: Record<Line["kind"], string> = { log: dark ? "text-zinc-100" : "text-zinc-800", info: "text-sky-500", warn: "text-amber-500", error: "text-red-500", system: "text-zinc-500 italic" };
  const btn = "px-3 py-1.5 rounded-lg text-[13px] font-bold border transition-colors";
  const LH = 22;

  return (
    <div className="space-y-4">
      <p className="text-center text-[13px] text-zinc-600 dark:text-zinc-400">
        Runs <b>browser JavaScript only</b> in an isolated sandbox – no Node.js APIs (<code>require</code>, <code>fs</code>, <code>process</code>), no network, no DOM of this page.
      </p>

      {/* toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={run} disabled={running} className={`${btn} bg-brand-orange text-white border-brand-orange disabled:opacity-60`}>{running ? "Running…" : "▶ Run"}</button>
        <label className="sr-only" htmlFor="js-sample">Load sample</label>
        <select id="js-sample" defaultValue="" onChange={(e) => { const s = SAMPLES[Number(e.target.value)]; if (s) { setCode(s.code); setOut([]); } e.target.value = ""; }}
          className={`${btn} border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900`}>
          <option value="" disabled>Load sample…</option>
          {SAMPLES.map((s, i) => <option key={s.name} value={i}>{s.name}</option>)}
        </select>
        <button type="button" onClick={copy} className={`${btn} border-zinc-200 dark:border-white/10`}>{copied ? "Copied" : "Copy"}</button>
        <button type="button" onClick={download} className={`${btn} border-zinc-200 dark:border-white/10`}>Download .js</button>
        <button type="button" onClick={() => setCode("")} className={`${btn} border-zinc-200 dark:border-white/10`}>Clear code</button>
        <button type="button" onClick={reset} className={`${btn} border-zinc-200 dark:border-white/10`}>Reset</button>
        <button type="button" onClick={() => setDark((d) => !d)} className={`${btn} border-zinc-200 dark:border-white/10 ml-auto`} aria-pressed={dark}>{dark ? "☀ Light" : "☾ Dark"}</button>
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        {/* editor */}
        <div className={`lg:col-span-3 rounded-2xl border overflow-hidden ${theme.wrap}`}>
          <div className={`px-4 py-2 text-[12px] font-bold border-b flex justify-between ${theme.bar}`}><span>script.js</span><span className="opacity-70">Ctrl/⌘ + Enter to run</span></div>
          <div className="relative flex h-[420px] font-mono text-[14px]" style={{ lineHeight: `${LH}px` }}>
            <div ref={gutterRef} aria-hidden="true" className={`select-none overflow-hidden text-right px-3 py-3 ${theme.gutter}`}>
              {Array.from({ length: lineCount }, (_, i) => <div key={i}>{i + 1}</div>)}
            </div>
            <div className="relative flex-1 min-w-0">
              <pre ref={preRef} aria-hidden="true" className={`absolute inset-0 m-0 p-3 overflow-hidden whitespace-pre pointer-events-none ${theme.text}`} dangerouslySetInnerHTML={{ __html: html }} />
              <textarea ref={taRef} value={code} spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" aria-label="JavaScript code editor"
                onChange={(e) => { setCode(e.target.value); updateSugg(e.target.value, e.target.selectionStart); }}
                onKeyDown={onKeyDown} onScroll={onScroll} onClick={() => setSugg(null)} onBlur={() => setTimeout(() => setSugg(null), 150)}
                className={`absolute inset-0 w-full h-full p-3 m-0 resize-none bg-transparent text-transparent whitespace-pre overflow-auto outline-none ${theme.caret}`}
                style={{ lineHeight: `${LH}px`, tabSize: 2 }} wrap="off" />
              {sugg && caretPos && (
                <ul role="listbox" aria-label="Suggestions" className={`absolute z-10 min-w-[140px] rounded-lg border shadow-lg text-[13px] ${dark ? "bg-[#161b22] border-white/10 text-zinc-200" : "bg-white border-zinc-200 text-zinc-800"}`}
                  style={{ top: 12 + caretPos.line * LH - scroll.top, left: `calc(12px + ${caretPos.col}ch - ${scroll.left}px)` }}>
                  {sugg.items.map((s, i) => (
                    <li key={s} role="option" aria-selected={i === sugg.idx} onMouseDown={(e) => { e.preventDefault(); accept(s); }}
                      className={`px-3 py-1 cursor-pointer ${i === sugg.idx ? "bg-brand-orange text-white" : ""}`}>{s}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* console */}
        <div className={`lg:col-span-2 rounded-2xl border overflow-hidden flex flex-col ${theme.wrap}`}>
          <div className={`px-4 py-2 text-[12px] font-bold border-b flex justify-between ${theme.bar}`}>
            <span>Console output</span>
            <button type="button" onClick={() => setOut([])} className="hover:text-brand-orange">Clear</button>
          </div>
          <div className="h-[420px] overflow-auto p-3 font-mono text-[13px] space-y-1" role="log" aria-live="polite">
            {out.length === 0 && <p className="text-zinc-500">{running ? "Running…" : "Press Run to see output here."}</p>}
            {out.map((l, i) => (
              <pre key={i} className={`m-0 whitespace-pre-wrap break-words ${outColor[l.kind]} ${l.kind === "error" ? "bg-red-500/10 rounded px-1" : l.kind === "warn" ? "bg-amber-500/10 rounded px-1" : ""}`}>{l.text}</pre>
            ))}
          </div>
        </div>
      </div>

      {/* history */}
      <div className="rounded-2xl border border-zinc-200 dark:border-white/10 p-4">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-[15px] font-bold text-zinc-900 dark:text-white">Execution history</h2>
          {history.length > 0 && <button type="button" onClick={() => setHistory([])} className="text-[12px] font-bold hover:text-brand-orange">Clear history</button>}
        </div>
        {history.length === 0 ? <p className="text-[13px] text-zinc-500">Your last 20 runs will appear here. Click one to restore its code.</p> : (
          <ul className="space-y-1.5 max-h-48 overflow-auto">
            {history.map((h) => (
              <li key={h.id}>
                <button type="button" onClick={() => setCode(h.code)} className="w-full text-left flex items-center gap-3 text-[13px] px-2 py-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/5">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${h.status === "ok" ? "bg-emerald-500" : h.status === "error" ? "bg-red-500" : "bg-amber-500"}`} aria-hidden="true" />
                  <span className="text-zinc-500 shrink-0">{h.at}</span>
                  <span className="font-mono truncate flex-1 text-zinc-800 dark:text-zinc-200">{h.code.split("\n").find((x) => x.trim()) ?? "(empty)"}</span>
                  <span className="text-zinc-500 shrink-0">{h.status} · {h.ms} ms · {h.lines} lines</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div ref={hostRef} />
    </div>
  );
}
