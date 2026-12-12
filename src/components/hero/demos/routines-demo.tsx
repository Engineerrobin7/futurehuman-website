"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import {
  Calendar,
  Check,
  Clock,
  FileText,
  Mail,
  Monitor,
  Repeat,
} from "lucide-react";
import { routinesHero } from "@/content/futurehuman-content";

const checklistIcons = [Calendar, Mail, Monitor, FileText];

export function RoutinesDemo() {
  const reduce = useSafeReducedMotion();
  const [view, setView] = useState<"running" | "report">("running");

  return (
    <div className="flex min-h-[480px] flex-col bg-smoke p-5 sm:min-h-[510px] sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-serif text-[2rem] leading-none tracking-[-0.025em] text-ink">
          {routinesHero.goodMorning}
        </p>
        <div className="inline-flex items-center gap-1 rounded-full border border-line bg-smoke-soft p-0.5 text-[0.7rem]">
          <button
            type="button"
            onClick={() => setView("running")}
            className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
              view === "running"
                ? "bg-card text-ink shadow-xs"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            {routinesHero.cadence}
          </button>
          <button
            type="button"
            onClick={() => setView("report")}
            className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
              view === "report"
                ? "bg-card text-ink shadow-xs"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            {routinesHero.secondCadence}
          </button>
        </div>
      </div>

      {/* State 1 card (matches Littlebird hero-tab-routines.png) */}
      <div className="mt-5 rounded-2xl border border-line bg-card p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-smoke-soft text-ink-soft">
              <Repeat className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[0.88rem] font-semibold text-ink">
                {routinesHero.title}
              </p>
              <p className="text-[0.72rem] text-ink-faint">
                {routinesHero.cadence}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-moss-wash px-2.5 py-1 text-[0.72rem] font-medium text-moss">
              <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
              Done
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-smoke-soft px-2.5 py-1 text-[0.72rem] text-ink-soft">
              <Clock className="h-3 w-3" aria-hidden="true" />
              8:00 AM
            </span>
          </div>
        </div>

        <motion.ul
          className="mt-4 divide-y divide-line"
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {routinesHero.checklist.map((item, index) => {
            const Icon = checklistIcons[index] ?? Check;
            return (
              <motion.li
                key={item}
                initial={reduce ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className="flex items-center justify-between gap-3 py-2.5 text-[0.8rem] text-ink"
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className="h-3.5 w-3.5 shrink-0 text-moss"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </span>
                <Check
                  className="h-3.5 w-3.5 shrink-0 text-moss"
                  aria-hidden="true"
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </div>

      {/* State 2 card: Tuesday 8:00 AM brief */}
      <div className="mt-4 rounded-2xl border border-line bg-smoke-soft/80 p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[0.84rem] font-semibold text-ink">
            {routinesHero.secondTitle}
          </p>
          <span className="text-[0.72rem] text-ink-faint">
            {routinesHero.secondCadence}
          </span>
        </div>

        <ol className="mt-3 space-y-1.5 text-[0.78rem] leading-[1.5] text-ink-soft">
          {routinesHero.priorities.map((item, idx) => (
            <li key={item} className="flex gap-2">
              <span className="num font-semibold text-ink">{idx + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5 text-[0.74rem]">
          <span className="font-medium text-ink">{routinesHero.priority}</span>
          <span className="text-ink-faint">{routinesHero.nextRun}</span>
        </div>
      </div>
    </div>
  );
}
