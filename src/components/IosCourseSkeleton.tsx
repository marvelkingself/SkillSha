"use client";

import React from "react";

export function IosSpinner({ size = 24, className = "" }: { size?: number; className?: string }) {
  const blades = Array.from({ length: 12 });
  return (
    <div
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size }}
      role="status"
      aria-label="Loading"
    >
      {blades.map((_, i) => (
        <div
          key={i}
          className="absolute bg-current rounded-full"
          style={{
            top: "10%",
            left: "45%",
            width: "10%",
            height: "26%",
            borderRadius: "9999px",
            transformOrigin: "50% 150%",
            transform: `rotate(${i * 30}deg)`,
            opacity: 0.15 + (i / 12) * 0.85,
            animation: "ios-spinner 1s linear infinite",
            animationDelay: `${(-((12 - i) / 12)).toFixed(3)}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function IosCourseSkeleton() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0c0c0c] text-zinc-900 dark:text-white transition-colors duration-200">
      {/* 1. iOS Top Slim Ambient Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-50 overflow-hidden bg-zinc-200/40 dark:bg-white/5">
        <div className="h-full w-full bg-gradient-to-r from-brand-orange via-amber-400 to-brand-red animate-[ios-progress_1.6s_ease-out_infinite]" />
      </div>

      {/* 2. Apple / iPhone Floating Dynamic Island Activity Capsule */}
      <div className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2 rounded-full bg-zinc-950/85 dark:bg-zinc-900/90 text-white backdrop-blur-2xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.35)] animate-in fade-in slide-in-from-top-2 duration-200">
        <IosSpinner size={16} className="text-white" />
        <span className="text-[12px] font-semibold tracking-tight text-zinc-100">Opening course...</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
      </div>

      {/* 3. Header Skeleton Bar */}
      <header className="sticky top-0 z-40 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl border-b border-zinc-200/50 dark:border-white/5 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer" />
            <div className="w-24 h-5 rounded-md bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer" />
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="w-16 h-4 rounded bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer" />
            <div className="w-16 h-4 rounded bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer" />
            <div className="w-16 h-4 rounded bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer" />
            <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer" />
          </div>
        </div>
      </header>

      {/* 4. Hero & Detail Content Skeleton */}
      <main className="max-w-6xl mx-auto px-4 pt-8 md:pt-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Hero Details */}
          <div className="lg:col-span-7 flex flex-col text-left">
            {/* Category Badge */}
            <div className="w-36 h-6 rounded-md bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer mb-4" />

            {/* Course Title Lines */}
            <div className="w-4/5 h-10 sm:h-12 rounded-xl bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer mb-3" />
            <div className="w-3/5 h-10 sm:h-12 rounded-xl bg-zinc-200/90 dark:bg-zinc-800/90 skeleton-shimmer mb-5" />

            {/* Subtext Paragraph Lines */}
            <div className="space-y-2 mb-6 max-w-xl">
              <div className="w-full h-4 rounded-md bg-zinc-200/70 dark:bg-zinc-800/70 skeleton-shimmer" />
              <div className="w-11/12 h-4 rounded-md bg-zinc-200/70 dark:bg-zinc-800/70 skeleton-shimmer" />
              <div className="w-3/4 h-4 rounded-md bg-zinc-200/70 dark:bg-zinc-800/70 skeleton-shimmer" />
            </div>

            {/* Fee & Early-Bird Offer Banner Skeleton */}
            <div className="mb-6 p-4 rounded-2xl border border-zinc-200/80 dark:border-white/5 bg-zinc-50/80 dark:bg-zinc-900/30 max-w-xl skeleton-shimmer">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-32 h-5 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                <div className="w-24 h-4 rounded-md bg-zinc-200 dark:bg-zinc-800" />
              </div>
              <div className="flex items-baseline gap-3 mb-3">
                <div className="w-36 h-9 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
                <div className="w-20 h-5 rounded-md bg-zinc-200 dark:bg-zinc-800" />
                <div className="w-28 h-6 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
              </div>
              <div className="pt-2.5 border-t border-zinc-200/60 dark:border-white/5 flex items-center justify-between">
                <div className="w-44 h-4 rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="w-36 h-4 rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>
            </div>

            {/* Dynamic Stats Row Skeleton */}
            <div className="flex items-center gap-4 mb-6 pt-4 border-t border-zinc-200 dark:border-white/10 w-fit">
              <div>
                <div className="w-20 h-5 rounded bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer mb-1" />
                <div className="w-24 h-3 rounded bg-zinc-200/70 dark:bg-zinc-800/70 skeleton-shimmer" />
              </div>
              <div className="w-px h-8 bg-zinc-200 dark:bg-white/10" />
              <div>
                <div className="w-16 h-5 rounded bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer mb-1" />
                <div className="w-24 h-3 rounded bg-zinc-200/70 dark:bg-zinc-800/70 skeleton-shimmer" />
              </div>
              <div className="w-px h-8 bg-zinc-200 dark:bg-white/10" />
              <div>
                <div className="w-16 h-5 rounded bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer mb-1" />
                <div className="w-24 h-3 rounded bg-zinc-200/70 dark:bg-zinc-800/70 skeleton-shimmer" />
              </div>
            </div>

            {/* CTA Buttons Skeleton */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <div className="w-full sm:w-48 h-12 rounded-xl bg-zinc-300 dark:bg-zinc-700 skeleton-shimmer" />
              <div className="w-full sm:w-44 h-12 rounded-xl bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer" />
            </div>
          </div>

          {/* Right Column: Visual Card / Form Skeleton */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="p-6 rounded-3xl border border-zinc-200/80 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-900/20 skeleton-shimmer h-[440px] flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-32 h-6 rounded-md bg-zinc-200 dark:bg-zinc-800" />
                <div className="w-full h-8 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                <div className="space-y-2">
                  <div className="w-full h-3 rounded bg-zinc-200 dark:bg-zinc-800" />
                  <div className="w-4/5 h-3 rounded bg-zinc-200 dark:bg-zinc-800" />
                  <div className="w-3/4 h-3 rounded bg-zinc-200 dark:bg-zinc-800" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="w-full h-11 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                <div className="w-full h-11 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
              </div>
            </div>
          </div>
        </div>

        {/* 5. Curriculum / Bento Section Skeleton */}
        <div className="mt-14 pt-10 border-t border-zinc-200/70 dark:border-white/5">
          <div className="text-center max-w-md mx-auto mb-8">
            <div className="w-28 h-5 rounded-full bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer mx-auto mb-3" />
            <div className="w-3/4 h-8 rounded-xl bg-zinc-200 dark:bg-zinc-800 skeleton-shimmer mx-auto mb-2" />
            <div className="w-1/2 h-4 rounded-md bg-zinc-200/70 dark:bg-zinc-800/70 skeleton-shimmer mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((idx) => (
              <div key={idx} className="p-6 rounded-3xl border border-zinc-200/80 dark:border-white/5 bg-zinc-50/50 dark:bg-zinc-900/20 skeleton-shimmer space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                  <div className="w-40 h-6 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
                </div>
                <div className="space-y-2.5">
                  <div className="w-full h-3.5 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                  <div className="w-5/6 h-3.5 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                  <div className="w-4/6 h-3.5 rounded bg-zinc-200/80 dark:bg-zinc-800/80" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
