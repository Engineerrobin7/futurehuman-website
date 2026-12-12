type AvatarTone = "red" | "green" | "clay" | "moss" | "ink" | "amber" | "cream";

const toneClasses: Record<AvatarTone, string> = {
  red: "bg-[#8f1d32] text-[#fff8ef] border-[#6e1324]",
  green: "bg-[#0d5c3f] text-[#f4f8ee] border-[#08422d]",
  clay: "bg-[var(--clay)] text-[#fff8ef] border-[#a84c36]",
  moss: "bg-[var(--moss)] text-[#f4f8ee] border-[#1c382c]",
  ink: "bg-[var(--ink)] text-[var(--cream)] border-[#0c0d08]",
  amber: "bg-[var(--amber)] text-[var(--ink)] border-[#c8943f]",
  cream: "bg-[var(--cream)] text-[var(--ink)] border-[rgba(27,28,20,0.14)]",
};

export function Avatar({
  label,
  tone = "ink",
  className,
  ring = false,
}: {
  label: string;
  tone?: AvatarTone;
  className?: string;
  ring?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex select-none items-center justify-center rounded-full border font-sans font-semibold uppercase leading-none ${
        toneClasses[tone]
      } ${ring ? "ring-2 ring-[var(--card)]" : ""} ${className ?? "h-7 w-7 text-[0.68rem]"}`}
    >
      {label.slice(0, 2)}
    </span>
  );
}

/**
 * Overlapping circular avatars specified in the PDF:
 * a red one with "S" and a green one with "J".
 */
export function AvatarPair({ className }: { className?: string }) {
  return (
    <span className={`flex items-center ${className ?? ""}`} aria-hidden="true">
      <Avatar label="S" tone="red" className="h-7 w-7 text-[0.68rem]" ring />
      <Avatar
        label="J"
        tone="green"
        className="-ml-2 h-7 w-7 text-[0.68rem]"
        ring
      />
    </span>
  );
}
