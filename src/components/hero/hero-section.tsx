import { ArrowRight } from "lucide-react";
import { HeroShowcase } from "@/components/hero/hero-showcase";
import { HeroLandscapeBackdrop } from "@/components/ui/scenic-backdrop";
import { brand } from "@/content/futurehuman-content";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-smoke pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <HeroLandscapeBackdrop />

      <div className="wrap relative z-10 text-center">
        <h1 className="display mx-auto max-w-[18ch] text-[clamp(2.85rem,6.1vw,4.5rem)] text-ink">
          {brand.headline}
        </h1>
        <p className="lede mx-auto mt-5 max-w-[540px] text-ink-soft">
          {brand.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a href="#smartband" className="btn btn-primary">
            Discover the Smartband
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#how-futurehuman-works" className="btn btn-outline">
            How Futurehuman works
          </a>
        </div>

        <div className="mt-12 sm:mt-16">
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
