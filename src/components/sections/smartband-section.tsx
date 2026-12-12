import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SmartbandVisual } from "@/components/sections/smartband-visual";
import { smartband } from "@/content/futurehuman-content";

export function SmartbandSection() {
  return (
    <section
      id="smartband"
      data-nav-theme="dark"
      className="section on-dark relative overflow-hidden bg-ink text-cream"
    >
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(230,179,92,0.12),transparent_68%)]" />
      <div className="pointer-events-none absolute -bottom-48 left-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(13,92,63,0.28),transparent_70%)]" />

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="eyebrow">{smartband.eyebrow}</span>
          <h2 className="h2 mt-5 max-w-[14ch]">{smartband.heading}</h2>
          <h3 className="mt-7 max-w-[22ch] font-serif text-[1.6rem] leading-[1.18] tracking-[-0.02em] text-cream sm:text-[1.95rem]">
            {smartband.subheading}
          </h3>
          <p className="mt-4 max-w-xl text-[1rem] leading-[1.7] text-cream/76">
            {smartband.body}
          </p>
          <p className="mt-6 max-w-lg border-l-2 border-amber/70 pl-4 font-serif text-[1.15rem] leading-[1.4] text-cream/95">
            {smartband.tagline}
          </p>
          <a href="#smartband-visual" className="link-arrow mt-8">
            {smartband.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <SmartbandVisual />
        </Reveal>
      </div>
    </section>
  );
}
