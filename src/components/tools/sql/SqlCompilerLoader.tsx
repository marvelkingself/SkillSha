"use client";

import dynamic from "next/dynamic";

const SqlCompiler = dynamic(() => import("./SqlCompiler"), {
  ssr: false,
  loading: () => (
    <div className="max-w-6xl mx-auto" aria-busy="true">
      <div className="h-8 w-full mb-3 rounded-full bg-zinc-100 dark:bg-white/5 animate-pulse" />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4">
        <div className="h-[350px] rounded-2xl bg-zinc-900/90 animate-pulse" />
        <div className="h-[350px] rounded-2xl bg-zinc-100 dark:bg-white/5 animate-pulse" />
      </div>
    </div>
  ),
});

export default function SqlCompilerLoader() {
  return <SqlCompiler />;
}
