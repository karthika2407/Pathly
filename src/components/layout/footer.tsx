import Link from "next/link";
import { PathlyLogo } from "@/components/ui/pathly-logo";

const PLATFORM_LINKS = [
  { label: "Explore AI Tools", href: "/explore" },
  { label: "Career Roadmaps", href: "/roadmap" },
  { label: "AI Tutor Preview", href: "/tutor" },
  { label: "Practical Tasks", href: "/tasks" },
  { label: "Portfolio Preview", href: "/portfolio" },
];

const WORKSPACE_LINKS = [
  { label: "Onboarding", href: "/onboarding" },
  { label: "Student Dashboard", href: "/dashboard" },
  { label: "Sign In", href: "/login" },
  { label: "Admin Studio", href: "/admin" },
];

const CATEGORY_LINKS = [
  { label: "Coding", href: "/explore?category=coding" },
  { label: "Research", href: "/explore?category=research" },
  { label: "Design", href: "/explore?category=design" },
  { label: "Data Analysis", href: "/explore?category=data-analysis" },
  { label: "Automation", href: "/explore?category=automation" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#06070C]">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <PathlyLogo href="/" size="lg" />
            <p className="max-w-sm text-sm leading-relaxed text-[#A3AAC2]">
              An AI-powered learning workspace designed to help students discover
              high-signal tools, follow personalised career roadmaps, and turn study
              sessions into portfolio-ready work.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-[#A3AAC2]">
              <span
                className="h-2 w-2 rounded-full bg-[#38BDF8]"
                aria-hidden="true"
              />
              <span>32 curated AI tools · 8 task categories</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D85A1]">
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PLATFORM_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#A3AAC2] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D85A1]">
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#A3AAC2] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D85A1]">
                Workspace
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {WORKSPACE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#A3AAC2] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.06] pt-7 text-xs text-[#7D85A1] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Pathly. Built to help students learn AI workflows responsibly
            and showcase practical work.
          </p>
          <p className="font-mono text-[11px] tracking-wide text-[#7D85A1]">
            Master AI. Build Your Future.
          </p>
        </div>
      </div>
    </footer>
  );
}
