"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Compass,
  FolderKanban,
  LayoutDashboard,
  Map,
  Menu,
  MessageSquareCode,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { PathlyLogo } from "@/components/ui/pathly-logo";
import { Badge } from "@/components/ui/badge";

interface WorkspaceShellProps {
  title: string;
  subtitle: string;
  phaseBadge?: string;
  phaseTone?: "violet" | "cyan" | "pink" | "starter";
  actions?: ReactNode;
  children: ReactNode;
}

const SIDEBAR_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Explore Tools", href: "/explore", icon: Compass },
  { label: "Roadmap", href: "/roadmap", icon: Map },
  { label: "AI Tutor", href: "/tutor", icon: MessageSquareCode },
  { label: "Tasks", href: "/tasks", icon: Wrench },
  { label: "Portfolio", href: "/portfolio", icon: FolderKanban },
  { label: "Onboarding", href: "/onboarding", icon: Sparkles },
  { label: "Admin", href: "/admin", icon: ShieldCheck },
];

export function WorkspaceShell({
  title,
  subtitle,
  phaseBadge = "Workspace",
  phaseTone = "cyan",
  actions,
  children,
}: WorkspaceShellProps) {
  const pathname = usePathname();
  const { authUser, syncMode, syncStatus, signOut } = usePathlyStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-[72px] items-center justify-between border-b border-white/[0.07] px-5">
        <PathlyLogo href="/" size="sm" />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close workspace navigation"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#A3AAC2] hover:text-white lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav aria-label="Workspace navigation" className="flex-1 space-y-1 px-3 py-5">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-gradient-to-r from-[#8B5CF6]/18 to-[#38BDF8]/10 text-white border border-[#8B5CF6]/30"
                  : "border border-transparent text-[#A3AAC2] hover:bg-white/[0.05] hover:text-white",
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon
                  className={cn(
                    "h-4 w-4",
                    active ? "text-[#38BDF8]" : "text-[#7D85A1]",
                  )}
                  aria-hidden="true"
                />
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/[0.07] p-4 space-y-3">
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-xs text-[#A3AAC2]">
          <p className="font-medium text-[#F4F5F8]">
            {syncMode === "supabase" && authUser ? "Account synced" : "Local workspace"}
          </p>
          <p className="mt-1 leading-relaxed text-[#7D85A1] truncate">
            {syncMode === "supabase" && authUser
              ? `${authUser.email}${syncStatus === "saving" ? " · Saving…" : ""}`
              : "Sign in to sync roadmap progress with Supabase."}
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#A3AAC2] transition-colors hover:bg-white/[0.05] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to landing page
        </Link>
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen bg-[#08090F]">
      {/* Subtle ambient background light */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 h-[440px] w-[540px] rounded-full bg-[#8B5CF6]/[0.08] blur-[120px]" />
        <div className="absolute top-20 right-0 h-[380px] w-[460px] rounded-full bg-[#38BDF8]/[0.06] blur-[130px]" />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 lg:border-r lg:border-white/[0.08] lg:bg-[#0A0C14]/90 lg:backdrop-blur-xl">
        {navContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close overlay"
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] border-r border-white/[0.1] bg-[#0A0C14]">
            {navContent}
          </aside>
        </div>
      ) : null}

      {/* Main Column */}
      <div className="relative flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between gap-4 border-b border-white/[0.08] bg-[#08090F]/80 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open workspace navigation"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#F4F5F8] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <h1 className="truncate font-display text-lg font-bold tracking-[-0.02em] text-[#F4F5F8] sm:text-xl">
                  {title}
                </h1>
                <Badge tone={phaseTone} className="hidden sm:inline-flex">
                  {phaseBadge}
                </Badge>
              </div>
              <p className="hidden truncate text-xs text-[#7D85A1] sm:block">
                {subtitle}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {actions}
            {authUser ? (
              <button
                type="button"
                onClick={() => void signOut()}
                className="inline-flex h-9 items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 text-xs font-medium text-[#E6EAF5] transition-colors hover:border-white/25 hover:bg-white/[0.08] cursor-pointer"
              >
                Sign out
              </button>
            ) : (
              <Link
                href="/login"
                className="inline-flex h-9 items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 text-xs font-medium text-[#E6EAF5] transition-colors hover:border-white/25 hover:bg-white/[0.08]"
              >
                Sign in
              </Link>
            )}
          </div>
        </header>

        <main id="main-content" className="flex-1 px-5 py-8 sm:px-8 sm:py-10">
          <div className="mx-auto w-full max-w-6xl space-y-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
