"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { AlignLeft, AudioLines, Pencil } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { ScenicPanelBackdrop } from "@/components/ui/scenic-backdrop";
import { meetingNotes } from "@/content/futurehuman-content";

const speakerTone = {
  green: "bg-moss-wash text-moss",
  ink: "bg-smoke-deep/80 text-ink",
} as const;

export function MeetingNotesSection() {
  // Default to "Summary" (index 1 in ["Your Notes", "Summary", "Transcript"])
  const [tab, setTab] = useState(1);
  const [scratchpad, setScratchpad] = useState(
    "Review five-year growth forecast with finance before Friday.",
  );
  const reduce = useSafeReducedMotion();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const count = meetingNotes.tabs.length;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % count;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next === null) return;
    event.preventDefault();
    setTab(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <section id="meeting-notes" className="section relative bg-smoke">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* LEFT PANEL: Meeting Notes mockup */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="scenic-card shadow-lg">
            <ScenicPanelBackdrop variant="sky" />
            <div className="app-window-outer relative">
              <div className="app-window-inner">
                <div className="border-b border-line px-5 py-5 sm:px-7">
                  <h3 className="font-serif text-[1.45rem] leading-snug tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                    {meetingNotes.title}
                  </h3>
                  <p className="mt-1 text-[0.78rem] text-ink-faint">
                    {meetingNotes.when}
                  </p>

                  <div
                    role="tablist"
                    aria-label="Meeting note views"
                    className="mt-4 inline-flex items-center gap-1 rounded-full border border-line bg-smoke-soft p-1"
                  >
                    {meetingNotes.tabs.map((label, index) => {
                      const Icon =
                        index === 0
                          ? Pencil
                          : index === 1
                            ? AlignLeft
                            : AudioLines;
                      return (
                        <button
                          key={label}
                          ref={(node) => {
                            tabsRef.current[index] = node;
                          }}
                          type="button"
                          role="tab"
                          id={`notes-tab-${index}`}
                          aria-selected={tab === index}
                          aria-controls={`notes-panel-${index}`}
                          tabIndex={tab === index ? 0 : -1}
                          onClick={() => setTab(index)}
                          onKeyDown={(event) => onKeyDown(event, index)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.74rem] font-medium transition-colors ${
                            tab === index
                              ? "bg-card text-ink shadow-xs"
                              : "text-ink-soft hover:text-ink"
                          }`}
                        >
                          <Icon className="h-3 w-3" aria-hidden="true" />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="min-h-[430px] p-5 sm:p-7">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={tab}
                      id={`notes-panel-${tab}`}
                      role="tabpanel"
                      aria-labelledby={`notes-tab-${tab}`}
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.25 }}
                    >
                      {tab === 0 ? (
                        <div>
                          <label htmlFor="notes-scratchpad" className="sr-only">
                            Your Notes
                          </label>
                          <textarea
                            id="notes-scratchpad"
                            value={scratchpad}
                            onChange={(e) => setScratchpad(e.target.value)}
                            rows={10}
                            className="w-full rounded-xl border border-line bg-card p-4 text-[0.88rem] leading-[1.65] text-ink outline-none focus:border-moss"
                          />
                        </div>
                      ) : tab === 1 ? (
                        <div className="space-y-6">
                          <div>
                            <p className="text-[0.8rem] font-semibold text-ink">
                              {meetingNotes.summaryLabel}
                            </p>
                            <p className="mt-2 text-[0.88rem] leading-[1.65] text-ink-soft">
                              {meetingNotes.summary}
                            </p>
                          </div>

                          <div>
                            <p className="text-[0.8rem] font-semibold text-ink">
                              {meetingNotes.decisionsLabel}
                            </p>
                            <ul className="mt-2.5 space-y-2">
                              {meetingNotes.decisions.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-[0.84rem] leading-[1.55] text-ink-soft"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="text-[0.8rem] font-semibold text-ink">
                              {meetingNotes.actionsLabel}
                            </p>
                            <ul className="mt-2.5 space-y-2.5">
                              {meetingNotes.actions.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center border border-ink/35 bg-card text-[0.55rem] leading-none text-ink"
                                  >
                                    ■
                                  </span>
                                  <span className="text-[0.84rem] leading-[1.55] text-ink">
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <p className="text-[0.8rem] font-semibold text-ink">
                            Transcript
                          </p>
                          <ol className="mt-4 space-y-5">
                            {meetingNotes.transcript.map((line, index) => (
                              <li key={index} className="flex gap-3">
                                <Avatar
                                  label={line.speaker === "You" ? "JD" : "J"}
                                  tone={line.tone === "green" ? "green" : "ink"}
                                  className="mt-0.5 h-7 w-7 text-[0.6rem]"
                                />
                                <div className="min-w-0">
                                  <span
                                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[0.68rem] font-medium ${
                                      speakerTone[line.tone]
                                    }`}
                                  >
                                    {line.speaker}
                                  </span>
                                  <p className="mt-1.5 text-[0.86rem] leading-[1.6] text-ink-soft">
                                    {line.text}
                                  </p>
                                </div>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Heading & body */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <span className="eyebrow">{meetingNotes.eyebrow}</span>
          <h2 className="h2 mt-5 text-ink">{meetingNotes.heading}</h2>
          <p className="lede mt-5 max-w-lg text-ink-soft">
            {meetingNotes.body}
          </p>
        </div>
      </div>
    </section>
  );
}
