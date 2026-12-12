import { Reveal } from "@/components/ui/reveal";
import { trustedBy } from "@/content/futurehuman-content";

function BrandMark({ name }: { name: string }) {
  switch (name) {
    case "Uber":
      return (
        <span className="font-sans text-[1.6rem] font-semibold tracking-[-0.06em] text-ink">
          Uber
        </span>
      );
    case "Morgan Stanley":
      return (
        <span className="font-serif text-[1.45rem] font-normal tracking-[-0.015em] text-ink">
          Morgan Stanley
        </span>
      );
    case "Harvard":
      return (
        <span className="inline-flex items-center gap-2 font-serif text-[1.35rem] font-semibold tracking-[0.04em] text-ink">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M4 3h16v9c0 5-3.5 8.2-8 9.8C7.5 20.2 4 17 4 12V3zm3 3v6c0 3.2 2 5.4 5 6.6 3-1.2 5-3.4 5-6.6V6H7z" />
          </svg>
          Harvard
        </span>
      );
    case "Amazon":
      return (
        <span className="inline-flex flex-col items-center leading-none text-ink">
          <span className="font-sans text-[1.45rem] font-bold tracking-[-0.04em]">
            Amazon
          </span>
          <svg
            viewBox="0 0 80 12"
            className="-mt-0.5 h-2.5 w-14 fill-none stroke-current"
            aria-hidden="true"
          >
            <path
              d="M8 3c18 8 44 8 62 0"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M64 1l6 2-3 5"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
    case "Nestlé":
      return (
        <span className="font-serif text-[1.5rem] italic tracking-[-0.01em] text-ink">
          Nestlé
        </span>
      );
    case "Mercedes Benz":
      return (
        <span className="inline-flex items-center gap-2 font-sans text-[1.08rem] font-semibold tracking-[0.06em] text-ink">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-none stroke-current"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9.5" />
            <path d="M12 2.5V12l-7.5 5M12 12l7.5 5" strokeLinecap="round" />
          </svg>
          Mercedes Benz
        </span>
      );
    case "Walmart":
      return (
        <span className="inline-flex items-center gap-1.5 font-sans text-[1.35rem] font-bold tracking-[-0.03em] text-ink">
          Walmart
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 stroke-current"
            strokeWidth="2.6"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 3v4M12 17v4M4.2 7.5l3.5 2M16.3 14.5l3.5 2M19.8 7.5l-3.5 2M7.7 14.5l-3.5 2" />
          </svg>
        </span>
      );
    case "Netflix":
      return (
        <span className="font-sans text-[1.38rem] font-extrabold tracking-[0.12em] text-ink">
          Netflix
        </span>
      );
    default:
      return (
        <span className="font-sans text-[1.3rem] font-semibold text-ink">
          {name}
        </span>
      );
  }
}

function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
      aria-hidden={hidden ? true : undefined}
    >
      {trustedBy.logos.map((logo) => (
        <span
          key={logo}
          className="whitespace-nowrap opacity-85 transition-opacity duration-200 hover:opacity-100"
        >
          <BrandMark name={logo} />
        </span>
      ))}
    </div>
  );
}

export function TrustedBySection() {
  return (
    <section
      aria-labelledby="trusted-heading"
      className="section-tight relative border-b border-line bg-smoke"
    >
      <div className="wrap">
        <Reveal immediate>
          <p
            id="trusted-heading"
            className="text-center text-[0.82rem] font-medium tracking-[0.04em] text-ink-soft"
          >
            {trustedBy.label}
          </p>
        </Reveal>
      </div>

      <div className="marquee-host mask-fade-x mt-8 overflow-hidden">
        <div className="animate-marquee flex w-max items-center">
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </div>
    </section>
  );
}
