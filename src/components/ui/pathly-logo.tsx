import Link from "next/link";
import { cn } from "@/lib/cn";

interface PathlyLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  showTag?: boolean;
  className?: string;
}

export function PathlyLogo({
  href = "/",
  size = "md",
  showTag = false,
  className,
}: PathlyLogoProps) {
  const iconSize = size === "sm" ? 26 : size === "lg" ? 36 : 30;
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-xl" : "text-[1.125rem]";

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 group", className)}>
      <span
        className="relative inline-flex items-center justify-center rounded-xl p-[1px] shrink-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(139,92,246,0.9), rgba(56,189,248,0.75) 55%, rgba(236,72,153,0.7))",
          width: iconSize,
          height: iconSize,
        }}
        aria-hidden="true"
      >
        <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#0B0D17]">
          <svg
            width={Math.round(iconSize * 0.58)}
            height={Math.round(iconSize * 0.58)}
            viewBox="0 0 24 24"
            fill="none"
            className="transition-transform duration-300 group-hover:scale-105"
          >
            <path
              d="M5 17.5C5 12.2533 9.25329 8 14.5 8H19"
              stroke="url(#pathly-mark-grad)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M15.5 4.5L19.5 8L15.5 11.5"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="5.5" cy="17.5" r="2.2" fill="#8B5CF6" />
            <circle cx="11.5" cy="9.2" r="1.4" fill="#EC4899" />
            <defs>
              <linearGradient
                id="pathly-mark-grad"
                x1="5"
                y1="17.5"
                x2="19"
                y2="8"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#8B5CF6" />
                <stop offset="0.58" stopColor="#38BDF8" />
                <stop offset="1" stopColor="#EC4899" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </span>

      <span className="flex items-center gap-2">
        <span
          className={cn(
            "font-display font-bold tracking-[-0.03em] text-[#F4F5F8]",
            textSize,
          )}
        >
          Pathly
        </span>
        {showTag ? (
          <span className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-[#A3AAC2] uppercase">
            Beta
          </span>
        ) : null}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
      aria-label="Pathly home"
    >
      {content}
    </Link>
  );
}
