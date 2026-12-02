"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Database, SqlJsStatic } from "sql.js";
import { SEED_SQL, SAMPLES, DEFAULT_SQL } from "./seed";

type Result =
  | { kind: "rows"; sql: string; columns: string[]; rows: unknown[][] }
  | { kind: "ok"; sql: string; changes: number };

type Table = { name: string; columns: { name: string; type: string; pk: boolean }[]; count: number };



let sqlPromise: Promise<SqlJsStatic> | null = null;
function loadSqlJs(): Promise<SqlJsStatic> {
  if (sqlPromise) return sqlPromise;
  sqlPromise = new Promise((resolve, reject) => {
    const w = window as unknown as { initSqlJs?: (cfg: { locateFile: (f: string) => string }) => Promise<SqlJsStatic> };
    const init = () => w.initSqlJs!({ locateFile: (f) => `/sql-wasm/${f}` }).then(resolve, reject);
    if (typeof w.initSqlJs === "function") return init();
    const s = document.createElement("script");
    s.src = "/sql-wasm/sql-wasm.js";
    s.async = true;
    s.onload = init;
    s.onerror = () => reject(new Error("Could not load the SQL engine. Check your connection and refresh."));
    document.head.appendChild(s);
  });
  return sqlPromise;
}

/* ---------- Syntax highlighting ---------- */
const KEYWORDS = new Set(
  "select from where and or not insert into values update set delete create table drop alter add primary key references foreign unique null is in like between join inner left right outer full cross on as order by group having limit offset distinct union all case when then else end exists integer text real blob default asc desc if view index begin commit rollback with".split(" ")
);
const FUNCS = new Set("count sum avg min max round upper lower length substr coalesce ifnull date strftime abs total group_concat cast".split(" "));

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function highlight(code: string) {
  const re = /(--[^\n]*)|('(?:[^']|'')*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|([^\sA-Za-z0-9_'-]+|-)/g;
  let out = "";
  let m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    const [t, comment, str, num, word] = m;
    if (comment) out += `<span class="text-zinc-500 italic">${esc(t)}</span>`;
    else if (str) out += `<span class="text-emerald-400">${esc(t)}</span>`;
    else if (num) out += `<span class="text-amber-300">${t}</span>`;
    else if (word) {
      const l = word.toLowerCase();
      if (KEYWORDS.has(l)) out += `<span class="text-sky-400 font-semibold">${esc(t)}</span>`;
      else if (FUNCS.has(l)) out += `<span class="text-fuchsia-400">${esc(t)}</span>`;
      else out += esc(t);
    } else out += esc(t);
  }
  return out + "\n";
}

/* ---------- Friendly errors ---------- */
function lev(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function friendly(msg: string, tables: Table[]) {
  const t = /no such table: (\w+)/i.exec(msg);
  if (t) {
    const best = tables.map((x) => ({ n: x.name, d: lev(t[1].toLowerCase(), x.name) })).sort((a, b) => a.d - b.d)[0];
    return `${msg}.${best && best.d <= 3 ? ` Did you mean "${best.n}"?` : ""} Available tables: ${tables.map((x) => x.name).join(", ")}.`;
  }
  const c = /no such column: ([\w.]+)/i.exec(msg);
  if (c) return `${msg}. Check the column name in the schema panel (column names are case-sensitive in quotes).`;
  if (/syntax error/i.test(msg)) return `${msg}. Look for a missing comma, quote, parenthesis or keyword near that point.`;
  if (/UNIQUE constraint failed/i.test(msg)) return `${msg}. A row with that value already exists.`;
  if (/already exists/i.test(msg)) return `${msg}. Use DROP TABLE first or pick another name.`;
  return msg;
}

export default function SqlCompiler() {
  const [sql, setSql] = useState(DEFAULT_SQL);
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [tables, setTables] = useState<Table[]>([]);
  const [running, setRunning] = useState(false);
  const dbRef = useRef<Database | null>(null);
  const SQLRef = useRef<SqlJsStatic | null>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  const refreshSchema = useCallback(() => {
    const db = dbRef.current;
    if (!db) return;
    const names = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
    const list: Table[] = (names[0]?.values ?? []).map(([n]) => {
      const name = String(n);
      const info = db.exec(`PRAGMA table_info("${name.replace(/"/g, '""')}")`)[0];
      const count = Number(db.exec(`SELECT COUNT(*) FROM "${name.replace(/"/g, '""')}"`)[0]?.values[0][0] ?? 0);
      return {
        name,
        count,
        columns: (info?.values ?? []).map((r) => ({ name: String(r[1]), type: String(r[2] || ""), pk: Number(r[5]) > 0 })),
      };
    });
    setTables(list);
  }, []);

  const resetDb = useCallback(() => {
    if (!SQLRef.current) return;
    dbRef.current?.close();
    const db = new SQLRef.current.Database();
    db.run("PRAGMA foreign_keys = ON;");
    db.run(SEED_SQL);
    dbRef.current = db;
    refreshSchema();
  }, [refreshSchema]);

  useEffect(() => {
    let alive = true;
    loadSqlJs()
      .then((SQL) => {
        if (!alive) return;
        SQLRef.current = SQL;
        resetDb();
        setStatus("ready");
      })
      .catch((e) => {
        if (!alive) return;
        setError(String(e?.message ?? e));
        setStatus("failed");
      });
    return () => {
      alive = false;
      dbRef.current?.close();
      dbRef.current = null;
    };
  }, [resetDb]);

  const run = useCallback(() => {
    const db = dbRef.current;
    if (!db || !sql.trim()) return;
    setRunning(true);
    setError(null);
    const out: Result[] = [];
    const t0 = performance.now();
    try {
      for (const stmt of db.iterateStatements(sql)) {
        const text = stmt.getSQL().trim();
        const columns = stmt.getColumnNames();
        if (columns.length) {
          const rows: unknown[][] = [];
          while (stmt.step()) {
            rows.push(stmt.get());
            if (rows.length >= 1000) break;
          }
          out.push({ kind: "rows", sql: text, columns, rows });
        } else {
          stmt.step();
          out.push({ kind: "ok", sql: text, changes: /^\s*(insert|update|delete|replace)\b/i.test(text) ? db.getRowsModified() : 0 });
        }
        stmt.free();
      }
    } catch (e: unknown) {
      setError(friendly(String((e as Error)?.message ?? e), tables));
    }
    setTime(performance.now() - t0);
    setResults(out);
    setRunning(false);
    refreshSchema();
  }, [sql, tables, refreshSchema]);

  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      run();
    } else if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.currentTarget;
      const { selectionStart: s, selectionEnd: en } = ta;
      const next = sql.slice(0, s) + "  " + sql.slice(en);
      setSql(next);
      requestAnimationFrame(() => ta.setSelectionRange(s + 2, s + 2));
    }
  };

  const syncScroll = () => {
    if (preRef.current && taRef.current) {
      preRef.current.scrollTop = taRef.current.scrollTop;
      preRef.current.scrollLeft = taRef.current.scrollLeft;
    }
  };

  const btn = "px-4 py-2.5 rounded-xl text-[13px] font-bold transition disabled:opacity-50";

  return (
    <div className="max-w-6xl mx-auto">
      {/* Samples */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-3 -mx-1 px-1" aria-label="Example queries">
        {SAMPLES.map((s) => (
          <button key={s.label} type="button" onClick={() => setSql(s.sql)}
            className="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-brand-orange/50 hover:text-brand-orange">
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">
        <div className="min-w-0">
          {/* Editor */}
          <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-[#0d1117] shadow-lg">
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 text-[12px] text-zinc-400">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" /><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /><span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-mono">query.sql</span>
              </span>
              <span className="font-mono">
                {status === "loading" ? "Loading SQLite engine…" : status === "failed" ? "Engine failed to load" : "SQLite · in-browser"}
              </span>
            </div>
            <div className="relative h-[260px] sm:h-[300px] font-mono text-[13.5px] leading-[1.6]">
              <pre ref={preRef} aria-hidden="true"
                className="absolute inset-0 m-0 p-4 overflow-hidden whitespace-pre text-zinc-100 pointer-events-none"
                dangerouslySetInnerHTML={{ __html: highlight(sql) }} />
              <textarea ref={taRef} value={sql} onChange={(e) => setSql(e.target.value)} onKeyDown={onKey} onScroll={syncScroll}
                spellCheck={false} autoCapitalize="off" autoCorrect="off" aria-label="SQL editor"
                className="absolute inset-0 w-full h-full p-4 bg-transparent text-transparent caret-white resize-none outline-none whitespace-pre overflow-auto selection:bg-sky-500/30" />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <button type="button" onClick={run} disabled={status !== "ready" || running}
              className={`${btn} bg-gradient-to-r from-brand-orange to-brand-red text-white shadow-md hover:scale-[1.02] active:scale-95`}>
              ▶ Run SQL <span className="hidden sm:inline opacity-75 font-medium">(Ctrl + Enter)</span>
            </button>
            <button type="button" onClick={() => setSql("")} className={`${btn} border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300`}>Clear editor</button>
            <button type="button" onClick={() => { setSql(DEFAULT_SQL); }} className={`${btn} border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300`}>Reset editor</button>
            <button type="button" onClick={() => { setResults([]); setError(null); setTime(null); }} className={`${btn} border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300`}>Clear output</button>
            <button type="button" onClick={() => { resetDb(); setResults([]); setError(null); setTime(null); }} disabled={status !== "ready"}
              className={`${btn} border border-rose-500/30 text-rose-600 hover:bg-rose-500/10`}>Reset database</button>
            {time !== null && <span className="ml-auto text-[12px] font-semibold text-zinc-500">Executed in {time.toFixed(1)} ms</span>}
          </div>

          {/* Output */}
          <div className="mt-4 space-y-4" aria-live="polite">
            {error && (
              <div role="alert" className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/[0.06] text-[13.5px] text-rose-700 dark:text-rose-300">
                <b>Error:</b> {error}
              </div>
            )}
            {results.length === 0 && !error && (
              <div className="p-6 rounded-2xl border border-dashed border-zinc-300 dark:border-white/10 text-center text-[13.5px] text-zinc-500">
                Run a query to see results here. Try an example above.
              </div>
            )}
            {results.map((r, i) => (
              <div key={i} className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900/60 overflow-hidden">
                <div className="px-4 py-2 border-b border-zinc-100 dark:border-white/5 text-[12px] font-mono text-zinc-500 truncate">{r.sql}</div>
                {r.kind === "ok" ? (
                  <p className="px-4 py-3 text-[13.5px] font-semibold text-emerald-600">✓ Statement executed. {r.changes} row{r.changes === 1 ? "" : "s"} affected.</p>
                ) : (
                  <div className="overflow-auto max-h-[420px]">
                    <table className="w-full text-left text-[13px]">
                      <thead className="sticky top-0 bg-zinc-50 dark:bg-zinc-800">
                        <tr>{r.columns.map((c) => <th key={c} scope="col" className="py-2 px-3 font-bold text-zinc-900 dark:text-white whitespace-nowrap">{c}</th>)}</tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                        {r.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-zinc-50/70 dark:hover:bg-white/[0.02]">
                            {row.map((v, ci) => (
                              <td key={ci} className="py-1.5 px-3 whitespace-nowrap text-zinc-700 dark:text-zinc-300">
                                {v === null ? <span className="text-zinc-400 italic">NULL</span> : String(v)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <p className="px-3 py-2 text-[12px] text-zinc-500 border-t border-zinc-100 dark:border-white/5">
                      {r.rows.length} row{r.rows.length === 1 ? "" : "s"}{r.rows.length >= 1000 ? " (showing first 1000)" : ""}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Schema */}
        <aside className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/40 p-4 h-fit lg:sticky lg:top-28" aria-label="Database schema">
          <h2 className="text-[14px] font-bold text-zinc-900 dark:text-white mb-3">Database schema</h2>
          {status === "loading" && <div className="space-y-2">{[1, 2, 3, 4].map((k) => <div key={k} className="h-8 rounded-lg bg-zinc-100 dark:bg-white/5 animate-pulse" />)}</div>}
          <div className="space-y-2">
            {tables.map((t) => (
              <details key={t.name} className="group rounded-xl border border-zinc-100 dark:border-white/5">
                <summary className="cursor-pointer list-none flex items-center justify-between px-3 py-2 text-[13px] font-semibold text-zinc-800 dark:text-zinc-200">
                  <button type="button" onClick={(e) => { e.preventDefault(); setSql(`SELECT * FROM ${t.name} LIMIT 20;`); }}
                    className="font-mono hover:text-brand-orange text-left" title={`Query ${t.name}`}>{t.name}</button>
                  <span className="text-[11px] text-zinc-500">{t.count} rows</span>
                </summary>
                <ul className="px-3 pb-2 space-y-0.5">
                  {t.columns.map((c) => (
                    <li key={c.name} className="flex justify-between text-[12px] font-mono">
                      <span className="text-zinc-700 dark:text-zinc-300">{c.pk ? "🔑 " : ""}{c.name}</span>
                      <span className="text-zinc-400">{c.type}</span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="mt-3 text-[11.5px] text-zinc-500 leading-relaxed">Runs entirely in your browser. Changes are temporary and reset on refresh.</p>
        </aside>
      </div>
    </div>
  );
}
