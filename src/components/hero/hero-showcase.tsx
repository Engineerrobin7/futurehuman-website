"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { MeetingsDemo } from "@/components/hero/demos/meetings-demo";
import { ChatDemo } from "@/components/hero/demos/chat-demo";
import { RoutinesDemo } from "@/components/hero/demos/routines-demo";
import {
  HeroWindowSidebar,
  type SidebarTab,
} from "@/components/hero/hero-window-sidebar";

const views: Array<{
  id: string;
  label: SidebarTab;
  content: React.ReactNode;
}> = [
  { id: "meetings", label: "Meetings", content: <MeetingsDemo /> },
  { id: "memory", label: "Memory", content: <ChatDemo /> },
  { id: "routines", label: "Routines", content: <RoutinesDemo /> },
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const reduce = useSafeReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % views.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index - 1 + views.length) % views.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = views.length - 1;
    if (next === null) return;

    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="relative mx-auto max-w-[1040px]">
      {/* Floating Littlebird-style capsule pill tabs straddling the top edge */}
      <div className="relative z-20 -mb-5 flex justify-center">
        <div
          role="tablist"
          aria-label="Product views"
          className="inline-flex items-center gap-1 rounded-full border border-line bg-[#ebe5d5]/90 p-1.5 shadow-[0_12px_30px_-14px_rgba(27,28,21,0.3)] backdrop-blur-md"
        >
          {views.map((view, index) => {
            const isActive = active === index;
            return (
              <button
                key={view.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`showcase-tab-${view.id}`}
                aria-selected={isActive}
                aria-controls={`showcase-panel-${view.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={`rounded-full px-5 py-2 text-[0.82rem] font-medium transition-colors ${
                  isActive
                    ? "bg-moss text-cream shadow-xs"
                    : "text-ink/75 hover:bg-white/50 hover:text-ink"
                }`}
              >
                {view.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="app-window-outer">
        <div className="app-window-inner grid md:grid-cols-[216px_minmax(0,1fr)]">
          <HeroWindowSidebar activeTab={views[active].label} />
          <div className="relative min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={views[active].id}
                role="tabpanel"
                id={`showcase-panel-${views[active].id}`}
                aria-labelledby={`showcase-tab-${views[active].id}`}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {views[active].content}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
