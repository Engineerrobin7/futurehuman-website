import type { SVGProps } from "react";

/*
 * Original FutureHuman brand mark, created for this project because the
 * client PDF names the brand but does not supply a logo file. The mark is a
 * horizon + rising arc, drawn with the same ink/cream palette as the site.
 */
export function LogoMark({
  className,
  title,
  ...props
}: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <circle
        cx="20"
        cy="20"
        r="18.6"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8.5 24.4c3.2-6.1 6.7-9.2 11.5-9.2s8.3 3.1 11.5 9.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M11.4 28.2h17.2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle cx="20" cy="15.1" r="1.55" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className={markClassName ?? "h-7 w-7"} />
      <span className="font-serif text-[1.42rem] leading-none tracking-[-0.025em]">
        Futurehuman
      </span>
    </span>
  );
}

export function WordmarkInverse({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className={markClassName ?? "h-7 w-7"} />
      <span className="font-serif text-[1.42rem] leading-none tracking-[-0.025em] text-cream">
        Futurehuman
      </span>
    </span>
  );
}
