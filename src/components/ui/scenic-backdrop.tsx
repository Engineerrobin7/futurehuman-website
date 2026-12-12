/**
 * Atmospheric backdrop art inspired by Littlebird's painted landscapes
 * (sky, meadow, botanical, amber clouds, mauve dusk) without relying on
 * external stock photos or third-party asset URLs.
 */

export function HeroLandscapeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 top-[230px] overflow-hidden sm:top-[280px]"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #fffdf5 0%, #fcebd8 16%, #e7cfb8 34%, #b9cfce 54%, #9fc3d6 68%, #fffdf5 100%)",
        }}
      />
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-90"
      >
        <defs>
          <radialGradient id="fh-sun" cx="50%" cy="22%" r="48%">
            <stop offset="0%" stopColor="#fff9e8" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f8d2b2" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f8d2b2" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fh-hill-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6c92a4" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#466962" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="fh-hill-left" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#355e43" />
            <stop offset="100%" stopColor="#1e3c2a" />
          </linearGradient>
          <linearGradient id="fh-hill-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4d7a4f" />
            <stop offset="100%" stopColor="#2c4e38" />
          </linearGradient>
          <linearGradient id="fh-smoke-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdf5" stopOpacity="0" />
            <stop offset="68%" stopColor="#fffdf5" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#fffdf5" stopOpacity="1" />
          </linearGradient>
        </defs>

        <rect width="1440" height="760" fill="url(#fh-sun)" />

        {/* Distant mountain ridge */}
        <path
          d="M0 410 Q240 315 470 375 T980 355 T1440 330 L1440 760 L0 760 Z"
          fill="url(#fh-hill-far)"
        />
        {/* Mid-ground rolling meadow */}
        <path
          d="M0 470 Q310 385 620 450 T1180 420 T1440 435 L1440 760 L0 760 Z"
          fill="url(#fh-hill-right)"
          opacity="0.92"
        />
        {/* Left foreground botanical hill */}
        <path
          d="M0 390 Q180 410 310 530 T640 760 L0 760 Z"
          fill="url(#fh-hill-left)"
        />
        {/* Soft wildflower & leaf clusters on left and right margins */}
        <g opacity="0.7">
          <circle cx="88" cy="405" r="76" fill="#294c34" />
          <circle cx="152" cy="432" r="56" fill="#3a6641" />
          <circle cx="42" cy="462" r="64" fill="#1e3927" />
          <circle cx="1365" cy="442" r="80" fill="#345c42" />
          <circle cx="1295" cy="472" r="54" fill="#46724c" />
        </g>

        {/* Bottom mist fading seamlessly into white-smoke */}
        <rect y="460" width="1440" height="300" fill="url(#fh-smoke-fade)" />
      </svg>
    </div>
  );
}

export function ScenicPanelBackdrop({
  variant,
}: {
  variant: "botanical" | "sky" | "amber" | "mauve";
}) {
  const styles: Record<
    typeof variant,
    { bg: string; glow: string; accent: string }
  > = {
    botanical: {
      bg: "linear-gradient(145deg, #c6dec2 0%, #86ae7f 45%, #5c8a5e 100%)",
      glow: "radial-gradient(circle at 25% 20%, rgba(255,253,245,0.65), transparent 55%)",
      accent:
        "radial-gradient(circle at 82% 80%, rgba(39,72,58,0.45), transparent 55%)",
    },
    sky: {
      bg: "linear-gradient(155deg, #69a9d6 0%, #a4cde6 48%, #7db289 100%)",
      glow: "radial-gradient(circle at 20% 25%, rgba(255,253,245,0.65), transparent 52%)",
      accent:
        "radial-gradient(circle at 88% 72%, rgba(98,148,88,0.55), transparent 52%)",
    },
    amber: {
      bg: "linear-gradient(160deg, #e7b574 0%, #f1cc93 52%, #dfb478 100%)",
      glow: "radial-gradient(circle at 75% 22%, rgba(255,250,235,0.55), transparent 55%)",
      accent:
        "radial-gradient(circle at 18% 78%, rgba(212,140,76,0.35), transparent 55%)",
    },
    mauve: {
      bg: "linear-gradient(160deg, #b8839a 0%, #c897ab 52%, #dfb6c1 100%)",
      glow: "radial-gradient(circle at 22% 24%, rgba(255,248,245,0.42), transparent 52%)",
      accent:
        "radial-gradient(circle at 80% 78%, rgba(145,94,120,0.35), transparent 55%)",
    },
  };

  const s = styles[variant];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ background: s.bg }}
    >
      <div className="absolute inset-0" style={{ background: s.glow }} />
      <div className="absolute inset-0" style={{ background: s.accent }} />
    </div>
  );
}
