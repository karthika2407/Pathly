import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PathlyLogo } from "@/components/ui/pathly-logo";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#08090F] px-5 text-center">
      <div className="glass-panel max-w-md rounded-3xl p-8 space-y-5">
        <div className="flex justify-center">
          <PathlyLogo href="/" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-sky-300">
          404 · Route not found
        </p>
        <h1 className="font-display text-2xl font-bold text-[#F4F5F8]">
          That path isn&apos;t on the map
        </h1>
        <p className="text-sm text-[#A3AAC2]">
          The page you tried to open may have moved or does not exist.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <ButtonLink href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </ButtonLink>
          <Link
            href="/explore"
            className="inline-flex h-11 items-center rounded-xl border border-white/14 px-5 text-sm font-medium text-[#E2E6F2] hover:bg-white/[0.06]"
          >
            Explore tools
          </Link>
        </div>
      </div>
    </div>
  );
}
