"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, Check, FileText, Mic, Plus } from "lucide-react";
import { memory } from "@/content/futurehuman-content";

export function MemorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLUListElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const matchMedia = gsap.matchMedia();
    matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
      if (stepsRef.current) {
        gsap.fromTo(
          stepRefs.current.filter((step): step is HTMLLIElement =>
            Boolean(step),
          ),
          { opacity: 0.35, x: -8 },
          {
            opacity: 1,
            x: 0,
            duration: 0.45,
            stagger: 0.14,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stepsRef.current,
              start: "top 85%",
              once: true,
            },
          },
        );
      }
    });
    return () => matchMedia.revert();
  }, []);

  return (
    <section
      id="memory"
      ref={sectionRef}
      className="section memory-sunset-section relative"
    >
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* LEFT PANEL: User query + Futurehuman searches your context + Futurehuman's response */}
        <div className="lg:col-span-7">
          <div className="app-window-outer">
            <div className="app-window-inner p-6 sm:p-8">
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-smoke-deep/85 px-4 py-3 text-[0.88rem] font-medium text-ink">
                  <span className="sr-only">{memory.queryLabel}: </span>
                  {memory.query}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[0.74rem] font-semibold tracking-[0.08em] text-ink-faint uppercase">
                  {memory.searchLabel}
                </p>
                <ul ref={stepsRef} className="mt-3 space-y-2.5">
                  {memory.steps.map((step, index) => (
                    <li
                      key={step}
                      ref={(node) => {
                        stepRefs.current[index] = node;
                      }}
                      className="flex items-center gap-2.5 text-[0.86rem] text-ink-soft"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-moss"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[0.74rem] font-semibold tracking-[0.08em] text-ink-faint uppercase">
                  {memory.responseLabel}
                </p>
                <div className="mt-3 space-y-3 text-[0.94rem] leading-[1.68] text-ink">
                  {memory.response.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <div className="flex items-center gap-2 text-[0.75rem] text-ink-faint">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sources</span>
                  <div className="ml-2 flex flex-wrap gap-1.5">
                    {memory.sourceTypes.map((source) => (
                      <span
                        key={source}
                        className="rounded-full border border-line bg-smoke-soft px-2.5 py-0.5 text-[0.7rem] text-ink-soft"
                      >
                        {source}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-line bg-card p-3">
                  <p className="text-[0.82rem] text-ink-faint">
                    {memory.inputPlaceholder}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-line text-ink-faint">
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2 text-[0.72rem] text-ink-faint">
                      <span>Mode</span>
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-ink/15 text-ink">
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Editorial framing preserved per "As it is" */}
        <div className="lg:col-span-5">
          <span className="eyebrow">{memory.eyebrow}</span>
          <h2 className="h2 mt-5 text-ink">{memory.heading}</h2>
          <p className="lede mt-5 max-w-md text-ink-soft">{memory.query}</p>
        </div>
      </div>
    </section>
  );
}
