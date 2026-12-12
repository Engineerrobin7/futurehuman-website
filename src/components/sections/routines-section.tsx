"use client";

import { useState } from "react";
import { Check, Clock, Inbox, Sun } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ScenicPanelBackdrop } from "@/components/ui/scenic-backdrop";
import { routines } from "@/content/futurehuman-content";

const workflowIcons = [Sun, Inbox, Clock];

export function RoutinesSection() {
  const [selected, setSelected] = useState(1);

  return (
    <section id="routines" className="section relative bg-smoke">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{routines.eyebrow}</span>
          <h2 className="h2 mt-5 text-ink">{routines.heading}</h2>
          <p className="lede mx-auto mt-5 max-w-xl text-ink-soft">
            {routines.body}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-[960px]">
          <div className="scenic-card shadow-lg">
            <ScenicPanelBackdrop variant="mauve" />

            {/* Prompt card above app window matching Littlebird s-12-10800.png */}
            <div className="relative mx-auto mb-6 max-w-[680px] rounded-2xl border border-white/60 bg-smoke p-5 shadow-md">
              <p className="mono-label text-ink-faint">
                {routines.promptLabel}
              </p>
              <p className="mt-2 text-[0.95rem] leading-[1.6] text-ink">
                {routines.prompt}
              </p>
            </div>

            <div className="app-window-outer relative">
              <div className="app-window-inner grid lg:grid-cols-[280px_minmax(0,1fr)]">
                <aside className="border-b border-line bg-smoke-soft/80 p-5 lg:border-b-0 lg:border-r">
                  <p className="mono-label text-ink-faint">
                    {routines.workflowsLabel}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {routines.workflows.map((workflow, index) => {
                      const Icon = workflowIcons[index];
                      const active = selected === index;
                      return (
                        <li key={workflow.name}>
                          <button
                            type="button"
                            onClick={() => setSelected(index)}
                            aria-pressed={active}
                            className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                              active
                                ? "border-moss/30 bg-moss-wash/75 text-ink"
                                : "border-line bg-card text-ink-soft hover:text-ink"
                            }`}
                          >
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                                active
                                  ? "bg-moss text-cream"
                                  : "bg-smoke-soft text-ink-faint"
                              }`}
                            >
                              <Icon
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </span>
                            <span className="min-w-0 flex-1 truncate text-[0.8rem] font-medium">
                              {workflow.name} — {workflow.time}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </aside>

                <div className="p-5 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="mono-label text-ink-faint">
                        {routines.inboxLabel}
                      </p>
                      <p className="mono-label num mt-1.5 text-clay">
                        {routines.inboxTime}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-clay-wash text-clay">
                      <Inbox className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-4 rounded-xl border border-line bg-card px-4 py-3 text-[0.86rem] leading-[1.55] text-ink">
                    {routines.inboxBody}
                  </p>

                  <p className="mono-label mt-6 text-ink-faint">
                    {routines.needsLabel}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {routines.emails.map((email) => (
                      <li key={email.name} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                        <p className="text-[0.84rem] leading-[1.55] text-ink-soft">
                          <span className="font-semibold text-ink">
                            {email.name}
                          </span>
                          <span className="text-ink-faint"> — </span>
                          {email.meta}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-start gap-2.5 border-t border-line pt-4">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-moss"
                      aria-hidden="true"
                    />
                    <p className="text-[0.78rem] leading-[1.55] text-ink-faint">
                      {routines.canWait}
                    </p>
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
