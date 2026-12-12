import { ArrowUp } from "lucide-react";
import { Wordmark } from "@/components/ui/logo";
import { footer, navConfig } from "@/content/futurehuman-content";

export function SiteFooter() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-line bg-smoke pt-16 text-ink sm:pt-20"
    >
      <div className="wrap relative z-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <div>
            <Wordmark />
            <p className="display mt-6 max-w-[18ch] text-[clamp(2rem,4vw,3.25rem)] text-ink">
              {footer.tagline}
            </p>
            <p className="mt-4 max-w-xl text-[0.94rem] leading-[1.65] text-ink-soft">
              {footer.description}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:pt-1">
            <p className="mono-label text-ink-faint">Sections</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navConfig.featuresDropdown.items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.84rem] text-ink-soft transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="hairline mt-14 flex flex-wrap items-center justify-between gap-4 pt-6">
          <span className="text-[0.8rem] text-ink-faint">Futurehuman</span>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[0.8rem] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            Back to top
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line">
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      {/* Subtle Littlebird-style bottom horizon silhouette + giant watermark */}
      <div className="pointer-events-none relative mt-10 h-32 overflow-hidden sm:h-44">
        <p
          aria-hidden="true"
          className="display select-none text-center text-[clamp(4rem,13vw,11rem)] leading-none text-ink/[0.08]"
        >
          Futurehuman
        </p>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,253,245,0) 0%, rgba(168,195,163,0.28) 55%, rgba(92,138,94,0.4) 100%)",
          }}
        />
      </div>
    </footer>
  );
}
