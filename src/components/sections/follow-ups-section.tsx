"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { Check, Mail, Pencil } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ScenicPanelBackdrop } from "@/components/ui/scenic-backdrop";
import { followUps } from "@/content/futurehuman-content";

const initialBody = followUps.bodyParagraphs.join("\n\n");

export function FollowUpsSection() {
  const [editing, setEditing] = useState(false);
  const [subject, setSubject] = useState<string>(followUps.subject);
  const [body, setBody] = useState<string>(initialBody);
  const [approved, setApproved] = useState(false);
  const reduce = useSafeReducedMotion();

  return (
    <section id="follow-ups" className="section relative bg-smoke">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{followUps.eyebrow}</span>
          <h2 className="h2 mt-5 text-ink">{followUps.heading}</h2>
          <p className="lede mx-auto mt-5 max-w-xl text-ink-soft">
            {followUps.body}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-[920px]">
          <div className="scenic-card shadow-lg">
            <ScenicPanelBackdrop variant="amber" />
            <div className="app-window-outer relative">
              <div className="app-window-inner grid md:grid-cols-[230px_minmax(0,1fr)]">
                <aside className="flex flex-col border-b border-line bg-smoke-soft/85 p-5 md:border-b-0 md:border-r">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-clay-wash text-clay">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="mono-label mt-5 text-ink-faint">Meeting</p>
                  <p className="mt-1.5 text-[0.84rem] font-semibold leading-snug text-ink">
                    {followUps.meeting}
                  </p>
                  <p className="mono-label mt-5 text-ink-faint">Task</p>
                  <p className="mt-1.5 text-[0.82rem] leading-snug text-ink-soft">
                    {followUps.task}
                  </p>
                  <div className="mt-auto pt-6">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-medium ${
                        approved
                          ? "bg-moss-wash text-moss"
                          : "bg-smoke-deep/80 text-ink-faint"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          approved ? "bg-moss" : "bg-ink-faint"
                        }`}
                      />
                      {approved ? "Approved" : "Draft"}
                    </span>
                  </div>
                </aside>

                <div className="p-5 sm:p-7">
                  <div className="space-y-2.5 border-b border-line pb-4">
                    <div className="flex gap-3 text-[0.84rem]">
                      <span className="w-16 shrink-0 font-semibold text-ink-faint">
                        {followUps.toLabel}:
                      </span>
                      <span className="font-medium text-ink">
                        {followUps.to}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-[0.84rem]">
                      <span className="w-16 shrink-0 font-semibold text-ink-faint">
                        {followUps.subjectLabel}:
                      </span>
                      {editing ? (
                        <input
                          type="text"
                          value={subject}
                          onChange={(event) => setSubject(event.target.value)}
                          aria-label="Email subject"
                          className="min-w-0 flex-1 rounded-lg border border-line bg-card px-2.5 py-1 font-medium text-ink outline-none focus:border-moss"
                        />
                      ) : (
                        <span className="font-medium text-ink">{subject}</span>
                      )}
                    </div>
                  </div>

                  <div className="py-5">
                    {editing ? (
                      <textarea
                        value={body}
                        onChange={(event) => setBody(event.target.value)}
                        aria-label="Email body"
                        rows={11}
                        className="w-full resize-y rounded-xl border border-line bg-card p-4 text-[0.88rem] leading-[1.65] text-ink outline-none focus:border-moss"
                      />
                    ) : (
                      <div className="space-y-3.5">
                        {body.split("\n\n").map((paragraph, index) => (
                          <p
                            key={index}
                            className="text-[0.88rem] leading-[1.65] text-ink-soft"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={() => setApproved(true)}
                      disabled={approved}
                      className="btn btn-primary disabled:cursor-default disabled:opacity-65"
                    >
                      {followUps.review}
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditing((current) => !current);
                        setApproved(false);
                      }}
                      className="btn btn-outline"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      {editing ? "Preview" : "Edit draft"}
                    </button>
                    <AnimatePresence>
                      {approved ? (
                        <motion.span
                          initial={reduce ? false : { opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          role="status"
                          className="text-[0.76rem] font-medium text-moss"
                        >
                          Approved in this preview. No email is sent.
                        </motion.span>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
