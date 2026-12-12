"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import {
  AudioLines,
  Check,
  Mail,
  Pencil,
  AlignLeft,
  Square,
} from "lucide-react";
import { meetings } from "@/content/futurehuman-content";
import { AvatarPair } from "@/components/ui/avatar";

type Stage = "transcript" | "analyzing" | "summary";

export function MeetingsDemo() {
  const reduce = useSafeReducedMotion();
  const [stage, setStage] = useState<Stage>("transcript");
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if (reduce || manual) return;
    const sequence: Array<{ stage: Stage; ms: number }> = [
      { stage: "transcript", ms: 4200 },
      { stage: "analyzing", ms: 1600 },
      { stage: "summary", ms: 5600 },
    ];
    let idx = 1;
    let timer = window.setTimeout(function tick() {
      const current = sequence[idx];
      setStage(current.stage);
      idx = (idx + 1) % sequence.length;
      timer = window.setTimeout(tick, current.ms);
    }, sequence[0].ms);

    return () => window.clearTimeout(timer);
  }, [reduce, manual]);

  return (
    <div className="flex min-h-[480px] flex-col bg-smoke p-5 sm:min-h-[510px] sm:p-8">
      {/* Header matching Littlebird Meetings screen */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-[1.7rem] leading-tight tracking-[-0.02em] text-ink sm:text-[2.05rem]">
            {meetings.title}
          </h3>
          <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
            <span className="text-[0.76rem] text-ink-faint">
              {meetings.when}
            </span>
            <div className="inline-flex items-center gap-0.5 rounded-lg border border-line bg-smoke-soft p-0.5">
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-7 items-center justify-center rounded-md text-ink-faint"
              >
                <Pencil className="h-3 w-3" />
              </span>
              <button
                type="button"
                onClick={() => {
                  setManual(true);
                  setStage("summary");
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[0.72rem] font-medium transition-colors ${
                  stage === "summary"
                    ? "bg-card text-ink shadow-xs"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                <AlignLeft className="h-3 w-3" aria-hidden="true" />
                Summary
              </button>
              <button
                type="button"
                onClick={() => {
                  setManual(true);
                  setStage("transcript");
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[0.72rem] font-medium transition-colors ${
                  stage === "transcript"
                    ? "bg-card text-ink shadow-xs"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                <AudioLines className="h-3 w-3" aria-hidden="true" />
                Transcript
              </button>
            </div>

            {stage === "summary" ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-moss/25 bg-moss-wash px-2.5 py-1 text-[0.72rem] font-medium text-moss">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Send to attendees
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-ink-soft">
                  <Mail
                    className="h-3.5 w-3.5 text-[#c5221f]"
                    aria-hidden="true"
                  />
                  {meetings.gmail}
                </span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Right-side red "S" and green "J" overlapping avatars + Sarah Morgan +1 */}
        <div className="flex items-center gap-2.5">
          <AvatarPair />
          <span className="text-[0.78rem] font-medium text-ink-soft">
            {meetings.participant}
          </span>
        </div>
      </div>

      {/* Motion-graphic body */}
      <div className="relative mt-6 flex flex-1 flex-col justify-between">
        <AnimatePresence mode="wait" initial={false}>
          {stage === "transcript" ? (
            <motion.div
              key="transcript"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="flex flex-1 flex-col justify-between"
            >
              <div className="rounded-2xl border border-line bg-card p-5 shadow-xs">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[0.76rem] font-semibold text-ink">
                    <span className="h-2 w-2 animate-pulse-soft rounded-full bg-[#c5221f]" />
                    Live transcript
                  </span>
                  <span className="text-[0.72rem] text-ink-faint">
                    {meetings.liveTime}
                  </span>
                </div>
                <ul className="space-y-3">
                  {meetings.transcript.map((line, i) => (
                    <li
                      key={i}
                      className="grid grid-cols-[64px_minmax(0,1fr)] gap-3 text-[0.82rem] leading-[1.55]"
                    >
                      <span className="font-medium text-ink-faint">
                        {line.speaker}
                      </span>
                      <span className="text-ink">{line.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="text-[0.72rem] text-ink-faint">
                  {meetings.analyzing}
                </span>
                <div className="inline-flex items-center gap-2 rounded-2xl border border-line bg-card p-1.5 shadow-sm">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-moss-wash text-moss">
                    <AudioLines className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setManual(true);
                      setStage("analyzing");
                      window.setTimeout(() => setStage("summary"), 900);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-smoke-soft px-3 py-1.5 text-[0.74rem] font-medium text-ink transition-colors hover:bg-smoke-deep"
                  >
                    <Square
                      className="h-2.5 w-2.5 fill-current"
                      aria-hidden="true"
                    />
                    Stop
                  </button>
                </div>
              </div>
            </motion.div>
          ) : stage === "analyzing" ? (
            <motion.div
              key="analyzing"
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-line bg-smoke-soft/70 p-8 text-center"
            >
              <span className="h-7 w-7 animate-spin-slow rounded-full border-2 border-ink/15 border-t-moss" />
              <p className="mt-4 text-[0.9rem] font-medium text-ink">
                {meetings.analyzing}
              </p>
              <p className="mt-1 text-[0.76rem] text-ink-faint">
                {meetings.title}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="summary"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="space-y-5"
            >
              <div>
                <h4 className="text-[0.82rem] font-semibold text-ink">
                  Executive Summary
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-[0.84rem] leading-[1.6] text-ink-soft">
                  {meetings.summary.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[0.82rem] font-semibold text-ink">
                  Action Items
                </h4>
                <ul className="mt-2.5 space-y-2.5">
                  {meetings.actionItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1 h-3.5 w-3.5 shrink-0 rounded-[4px] border border-ink/25 bg-card"
                      />
                      <span className="text-[0.83rem] leading-[1.5] text-ink">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Keep both states' key copy accessible to assistive tech and subtle state strip */}
        <div className="mt-5 flex items-center justify-between border-t border-line pt-3 text-[0.7rem] text-ink-faint">
          <span>
            {stage === "summary"
              ? `${meetings.analyzing} Complete`
              : meetings.analyzing}
          </span>
          <button
            type="button"
            onClick={() => {
              setManual(true);
              setStage((prev) =>
                prev === "summary" ? "transcript" : "summary",
              );
            }}
            className="font-medium text-ink-soft underline decoration-line underline-offset-4 hover:text-ink"
          >
            {stage === "summary" ? "View Live Transcript" : "View Summary"}
          </button>
        </div>
      </div>
    </div>
  );
}
