"use client";

import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { ArrowUp, Mic, Plus, Search } from "lucide-react";
import { chat } from "@/content/futurehuman-content";
import { LogoMark } from "@/components/ui/logo";

export function ChatDemo() {
  const reduce = useSafeReducedMotion();

  return (
    <div className="flex min-h-[480px] flex-col bg-smoke p-5 sm:min-h-[510px] sm:p-7">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
        <span className="flex items-center gap-2">
          <LogoMark className="h-4 w-4 text-moss" />
          <span className="text-[0.82rem] font-semibold text-ink">
            Searchable memory
          </span>
        </span>
        <span className="text-[0.72rem] text-ink-faint">Chats</span>
      </div>

      {/* Compact project/chat chips on mobile */}
      <div className="mt-3 flex flex-wrap gap-1.5 md:hidden">
        {[...chat.projects, ...chat.chats].map((item) => (
          <span
            key={item}
            className="rounded-full border border-line bg-smoke-soft px-2.5 py-1 text-[0.68rem] text-ink-soft"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex-1 space-y-6 py-5">
        {chat.exchanges.map((exchange, index) => (
          <motion.div
            key={exchange.question}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: reduce ? 0 : 0.1 + index * 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-smoke-deep/80 px-4 py-2.5 text-[0.82rem] leading-[1.5] text-ink">
                {exchange.question}
              </p>
            </div>
            <div className="mt-3 flex gap-2.5">
              <LogoMark className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
              <div className="min-w-0">
                <p className="text-[0.72rem] font-semibold text-ink-faint">
                  Futurehuman
                </p>
                <p className="mt-0.5 max-w-[95%] text-[0.83rem] leading-[1.6] text-ink">
                  {exchange.answer}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-auto rounded-2xl border border-line bg-card p-3 shadow-xs">
        <div className="flex items-center gap-2.5 text-[0.8rem] text-ink-faint">
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ask Futurehuman</span>
        </div>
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
  );
}
