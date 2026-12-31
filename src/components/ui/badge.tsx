import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "neutral" | "violet" | "cyan" | "pink" | "starter";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_MAP: Record<BadgeTone, string> = {
  neutral: "border-white/10 bg-white/[0.04] text-[#C8CEE2]",
  violet: "border-[#8B5CF6]/30 bg-[#8B5CF6]/12 text-violet-200",
  cyan: "border-[#38BDF8]/30 bg-[#38BDF8]/12 text-sky-200",
  pink: "border-[#EC4899]/30 bg-[#EC4899]/12 text-pink-200",
  starter: "border-amber-300/25 bg-amber-300/10 text-amber-200",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tracking-[0.01em] whitespace-nowrap",
        TONE_MAP[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
