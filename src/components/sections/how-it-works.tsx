import { Check, LayoutGrid, Mail, MessageSquare, Monitor } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { LogoMark } from "@/components/ui/logo";
import { howItWorks } from "@/content/futurehuman-content";

const contextPills = [
  { label: "Your Screen", Icon: Monitor },
  { label: "Apps", Icon: LayoutGrid },
  { label: "Conversations", Icon: MessageSquare },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-futurehuman-works"
      data-nav-theme="dark"
      className="section on-dark context-purple-section relative overflow-hidden text-cream"
    >
      {/* Subtle atmospheric cloud glows matching Littlebird's plum sky */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-[460px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(142,102,214,0.22),transparent_68%)]" />
      <div className="pointer-events-none absolute right-[-8%] bottom-[12%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(234,161,103,0.2),transparent_70%)]" />

      <div className="wrap relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="h2 text-cream">{howItWorks.heading}</h2>
          <p className="mx-auto mt-5 max-w-xl text-[1.02rem] leading-[1.65] text-cream/85">
            {howItWorks.body}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-[760px]">
          {/* User query speech bubble */}
          <div className="flex justify-end">
            <div className="max-w-[420px] rounded-2xl rounded-br-sm bg-[#e5ecfb] px-5 py-3.5 text-[0.95rem] font-medium text-ink shadow-md">
              {howItWorks.query}
            </div>
          </div>

          {/* Left of Your Screen: Futurehuman logo replacing the bird logo */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/12 text-cream ring-1 ring-cream/25"
              title="Futurehuman"
            >
              <LogoMark className="h-5 w-5" />
            </span>

            {contextPills.map(({ label, Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-cream/22 bg-cream/10 px-4 py-2 text-[0.8rem] font-medium text-cream backdrop-blur-xs"
              >
                <Icon
                  className="h-3.5 w-3.5 text-cream/85"
                  aria-hidden="true"
                />
                {label}
              </span>
            ))}
          </div>

          {/* Meridian Partners Engagement Overview white-smoke card */}
          <div className="mt-5 rounded-[22px] border border-white/60 bg-smoke p-6 text-ink shadow-[0_32px_80px_-24px_rgba(18,12,44,0.55)] sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-cream">
                <LogoMark className="h-4 w-4" />
              </span>
              <span className="text-[1rem] font-semibold tracking-[-0.01em] text-ink">
                {howItWorks.account}
              </span>
            </div>

            <h3 className="mt-5 font-serif text-[1.65rem] leading-tight tracking-[-0.02em] text-ink">
              {howItWorks.cardTitle}
            </h3>

            <ul className="mt-4 space-y-3">
              {howItWorks.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />
                  <span className="text-[0.95rem] leading-[1.6] text-ink">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-4 text-[0.76rem] text-ink-faint">
              <span>From</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-smoke-deep/65 px-3 py-1 text-ink-soft">
                <Monitor className="h-3 w-3" aria-hidden="true" />
                Your Screen
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-smoke-deep/65 px-3 py-1 text-ink-soft">
                <MessageSquare
                  className="h-3 w-3 text-moss"
                  aria-hidden="true"
                />
                Conversations
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-smoke-deep/65 px-3 py-1 text-ink-soft">
                <Mail className="h-3 w-3 text-clay" aria-hidden="true" />
                Apps
              </span>
              <span className="ml-auto inline-flex items-center gap-1 text-moss">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Context connected
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
