import { Info } from "lucide-react";
import { cn } from "@/lib/cn";

interface PhaseNoticeProps {
  phase?: string;
  title: string;
  description: string;
  className?: string;
}

export function PhaseNotice({
  phase = "Note",
  title,
  description,
  className,
}: PhaseNoticeProps) {
  return (
    <div
      role="note"
      className={cn(
        "flex flex-col sm:flex-row sm:items-start gap-3 rounded-2xl border border-[#38BDF8]/20 bg-[#38BDF8]/[0.05] px-4 py-3.5 text-sm",
        className,
      )}
    >
      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/12 text-[#38BDF8]">
        <Info className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="space-y-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-sky-300">
            {phase}
          </span>
          <span className="font-medium text-[#F4F5F8]">{title}</span>
        </div>
        <p className="text-[13px] leading-relaxed text-[#A3AAC2]">
          {description}
        </p>
      </div>
    </div>
  );
}
