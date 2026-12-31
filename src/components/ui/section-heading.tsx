import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: "violet" | "cyan" | "pink";
  className?: string;
}

const EYEBROW_COLORS = {
  violet: "text-violet-300 border-[#8B5CF6]/25 bg-[#8B5CF6]/10",
  cyan: "text-sky-300 border-[#38BDF8]/25 bg-[#38BDF8]/10",
  pink: "text-pink-300 border-[#EC4899]/25 bg-[#EC4899]/10",
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  accent = "violet",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em]",
          EYEBROW_COLORS[accent],
        )}
      >
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F5F8] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-[#A3AAC2] sm:text-[1.0625rem]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
