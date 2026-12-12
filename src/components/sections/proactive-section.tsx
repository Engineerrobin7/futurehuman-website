import { Calendar, Clock, Mail, MessageSquare } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { proactive } from "@/content/futurehuman-content";

const alertIcons: Record<string, typeof Mail> = {
  Mail,
  Clock,
  Calendar,
};

export function ProactiveSection() {
  return (
    <section id="proactive" className="section relative bg-smoke">
      <div className="wrap">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT PANEL: 4 proactive alerts */}
          <ul className="order-2 space-y-4 lg:order-1 lg:col-span-7">
            {proactive.alerts.map((alert, index) => {
              const Icon = alertIcons[alert.kind] ?? MessageSquare;
              return (
                <li key={alert.text}>
                  <Reveal delay={index * 0.05}>
                    <div className="rounded-2xl border border-line bg-card p-5 shadow-[0_8px_28px_-18px_rgba(27,28,21,0.22)] transition-colors hover:border-ink/25 sm:p-6">
                      <div className="flex items-start gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-smoke-deep/75 text-ink">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="mono-label text-clay">
                              Needs attention
                            </span>
                            <span className="mono-label num text-ink-faint">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <p className="mt-2.5 text-[0.94rem] leading-[1.6] text-ink">
                            {alert.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          {/* RIGHT PANEL: Heading & body */}
          <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:col-span-5">
            <Reveal>
              <span className="eyebrow">{proactive.eyebrow}</span>
              <h2 className="h2 mt-5 text-ink">{proactive.heading}</h2>
              <p className="lede mt-5 max-w-lg text-ink-soft">
                {proactive.body}
              </p>
            </Reveal>
          </div>
        </div>

        {/* 93% Stat row matching Littlebird's 80% stat row */}
        <Reveal delay={0.1}>
          <div className="mt-20 flex flex-wrap items-center justify-between gap-8 border-y border-line py-12">
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <p className="display num text-[clamp(4.2rem,8vw,6.25rem)] leading-none text-ink">
                {proactive.stat}
              </p>
              <p className="max-w-md text-[1.05rem] leading-[1.55] text-ink-soft">
                {proactive.statCaption}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
