"use client";

import { useState } from "react";
import { ArrowRight, Check, FileText, Pencil, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ScenicPanelBackdrop } from "@/components/ui/scenic-backdrop";
import { meetingPrep } from "@/content/futurehuman-content";

export function MeetingPrepSection() {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [notes, setNotes] = useState(
    "• Confirm timeline for updated revenue projections\n• Align on partnership structure terms",
  );

  return (
    <section id="meeting-preparation" className="section relative bg-smoke">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* LEFT PANEL */}
        <Reveal className="lg:col-span-5">
          <span className="eyebrow">{meetingPrep.eyebrow}</span>
          <h2 className="h2 mt-5 text-ink">{meetingPrep.heading}</h2>
          <p className="lede mt-5 max-w-lg text-ink-soft">{meetingPrep.body}</p>
          <a href="#meeting-preparation-card" className="link-arrow mt-7">
            {meetingPrep.link}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        {/* RIGHT PANEL */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div id="meeting-preparation-card" className="scenic-card shadow-lg">
            <ScenicPanelBackdrop variant="botanical" />
            <div className="app-window-outer relative">
              <div className="app-window-inner p-5 sm:p-7">
                <h3 className="font-serif text-[1.5rem] leading-snug tracking-[-0.02em] text-ink sm:text-[1.8rem]">
                  {meetingPrep.title}
                </h3>
                <p className="mt-1.5 text-[0.78rem] text-ink-faint">
                  {meetingPrep.when}
                </p>

                <div
                  role="tablist"
                  aria-label="Meeting preparation view"
                  className="mt-4 inline-flex items-center gap-1 rounded-full border border-line bg-smoke-soft p-1"
                >
                  {meetingPrep.tabs.map((tab, index) => {
                    const isActive = activeTab === index;
                    const Icon = index === 0 ? Pencil : Sparkles;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(index)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.75rem] font-medium transition-colors ${
                          isActive
                            ? "bg-card text-ink shadow-xs"
                            : "text-ink-soft hover:text-ink"
                        }`}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {activeTab === 0 ? (
                  <div className="mt-5">
                    <label htmlFor="prep-your-notes" className="sr-only">
                      Your Notes
                    </label>
                    <textarea
                      id="prep-your-notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={8}
                      className="w-full rounded-xl border border-line bg-card p-4 text-[0.86rem] leading-[1.6] text-ink outline-none focus:border-moss"
                    />
                  </div>
                ) : (
                  <div className="mt-5">
                    <div className="inline-flex items-center gap-2 rounded-full bg-moss-wash px-3 py-1 text-[0.74rem] font-medium text-moss">
                      <Check
                        className="h-3.5 w-3.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      {meetingPrep.ready}
                    </div>

                    <dl className="mt-4 grid gap-2.5 sm:grid-cols-3">
                      {meetingPrep.details.map((detail) => (
                        <div
                          key={detail.label}
                          className="rounded-xl border border-line bg-smoke-soft px-3 py-2.5"
                        >
                          <dt className="text-[0.68rem] font-semibold text-ink-faint uppercase">
                            {detail.label}
                          </dt>
                          <dd className="mt-1 text-[0.78rem] leading-snug text-ink">
                            {detail.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-5">
                      <p className="text-[0.78rem] font-semibold text-ink">
                        {meetingPrep.contextLabel}
                      </p>
                      <ul className="mt-2 space-y-2">
                        {meetingPrep.context.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[0.83rem] leading-[1.5] text-ink-soft"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5">
                      <p className="text-[0.78rem] font-semibold text-ink">
                        {meetingPrep.openLabel}
                      </p>
                      <ul className="mt-2 space-y-2">
                        {meetingPrep.open.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[0.83rem] leading-[1.5] text-ink-soft"
                          >
                            <span className="mt-1 h-3.5 w-3.5 shrink-0 rounded-[4px] border border-ink/25 bg-card" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-[0.76rem] text-ink-faint">
                      <FileText
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <p>{meetingPrep.footnote}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
