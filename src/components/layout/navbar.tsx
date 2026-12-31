"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PRIMARY_NAV_ITEMS } from "@/data/platform";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/button";
import { PathlyLogo } from "@/components/ui/pathly-logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || menuOpen
          ? "border-b border-white/[0.08] bg-[#08090F]/82 backdrop-blur-xl shadow-[0_12px_40px_-24px_rgba(0,0,0,0.85)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <PathlyLogo href="/" />

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/[0.08] text-white"
                    : "text-[#A3AAC2] hover:bg-white/[0.04] hover:text-white",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <ButtonLink href="/dashboard" variant="ghost" size="sm">
            Dashboard
          </ButtonLink>
          <ButtonLink href="/onboarding" variant="primary" size="sm">
            Start Learning
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F4F5F8] transition-colors hover:bg-white/[0.08] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/[0.08] bg-[#08090F]/95 px-5 py-5 backdrop-blur-2xl md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                    active
                      ? "bg-[#8B5CF6]/15 text-white border border-[#8B5CF6]/30"
                      : "text-[#C5CBE0] hover:bg-white/[0.05] hover:text-white",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium text-[#C5CBE0] hover:bg-white/[0.05] hover:text-white"
            >
              Dashboard
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-4">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-sm font-medium text-[#F4F5F8]"
            >
              Sign in
            </Link>
            <Link
              href="/onboarding"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-sm font-semibold text-white"
            >
              Start Learning
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
