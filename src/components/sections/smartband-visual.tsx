import { Calendar, Database, Mic } from "lucide-react";
import { smartband } from "@/content/futurehuman-content";

const signalIcons = [Mic, Calendar, Database];

export function SmartbandVisual() {
  return (
    <div
      id="smartband-visual"
      className="relative mx-auto aspect-square w-full max-w-[520px]"
    >
      <div className="absolute inset-[7%] animate-spin-slow rounded-full border border-dashed border-cream/12" />
      <div className="absolute inset-[16%] rounded-full bg-[radial-gradient(circle,rgba(230,179,92,0.2),transparent_66%)] blur-2xl" />
      <div className="absolute inset-[10%] animate-float">
        <svg
          viewBox="0 0 420 420"
          role="img"
          aria-label="Illustration of the Futurehuman Smartband with a connected memory screen"
          className="h-full w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.45)]"
        >
          <defs>
            <linearGradient id="sb-band" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5a5b50" />
              <stop offset="45%" stopColor="#25261f" />
              <stop offset="100%" stopColor="#10110e" />
            </linearGradient>
            <linearGradient id="sb-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#243028" />
              <stop offset="100%" stopColor="#131a15" />
            </linearGradient>
            <radialGradient id="sb-glow">
              <stop offset="0%" stopColor="#e6b35c" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#e6b35c" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="210" cy="210" r="180" fill="url(#sb-glow)" />
          <circle
            cx="210"
            cy="210"
            r="164"
            fill="none"
            stroke="rgba(255,249,236,0.1)"
            strokeWidth="1"
            strokeDasharray="3 9"
          />

          <g transform="rotate(-16 210 210)">
            <ellipse
              cx="210"
              cy="210"
              rx="136"
              ry="164"
              fill="none"
              stroke="url(#sb-band)"
              strokeWidth="30"
            />
            <ellipse
              cx="210"
              cy="210"
              rx="150"
              ry="178"
              fill="none"
              stroke="rgba(255,249,236,0.1)"
              strokeWidth="1.2"
            />
            <rect
              x="142"
              y="110"
              width="136"
              height="200"
              rx="46"
              fill="#10120f"
              stroke="#4d4f43"
              strokeWidth="3"
            />
            <rect
              x="155"
              y="124"
              width="110"
              height="172"
              rx="35"
              fill="url(#sb-glass)"
              stroke="#374136"
              strokeWidth="1.5"
            />
            <text
              x="210"
              y="165"
              textAnchor="middle"
              fontSize="10"
              letterSpacing="2.4"
              fill="#e6b35c"
              fontFamily="Arial, sans-serif"
            >
              FUTUREHUMAN
            </text>
            <text
              x="210"
              y="207"
              textAnchor="middle"
              fontSize="38"
              letterSpacing="-2"
              fill="#fff9ec"
              fontFamily="Georgia, serif"
            >
              8:00
            </text>
            <path
              d="M172 228h10l5-11 6 23 6-16 5 7h8l5-13 6 22 6-15 5 6h9"
              fill="none"
              stroke="#e6b35c"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="174"
              y1="254"
              x2="246"
              y2="254"
              stroke="rgba(255,249,236,0.16)"
              strokeWidth="1"
            />
            <circle cx="210" cy="273" r="4.5" fill="#e6b35c" />
            <rect
              x="279"
              y="176"
              width="7"
              height="34"
              rx="3.5"
              fill="#4d4f43"
            />
          </g>
        </svg>
      </div>

      {smartband.signals.map((signal, index) => {
        const Icon = signalIcons[index];
        return (
          <span
            key={signal}
            className={`absolute inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 py-2 pr-3.5 pl-2.5 text-[0.68rem] font-medium text-cream/90 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md sm:text-[0.72rem] ${
              index === 0
                ? "animate-float top-[14%] left-[1%]"
                : index === 1
                  ? "animate-float-delayed top-[36%] right-[-2%]"
                  : "animate-float bottom-[12%] left-[6%]"
            }`}
          >
            <Icon className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            {signal}
          </span>
        );
      })}
    </div>
  );
}
