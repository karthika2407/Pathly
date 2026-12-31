"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, LogOut } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { usePathlyStore } from "@/components/providers/pathly-store-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { PathlyLogo } from "@/components/ui/pathly-logo";
import { PhaseNotice } from "@/components/ui/phase-notice";

export function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { authConfigured, authUser, signOut } = usePathlyStore();

  const initialError = searchParams.get("error");

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    initialError ? decodeURIComponent(initialError) : null,
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage(
        "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local and restart the server.",
      );
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || password.length < 6) {
      setErrorMessage("Enter a valid email and a password of at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });
        if (error) {
          setErrorMessage(error.message);
          return;
        }
        router.push("/dashboard");
        router.refresh();
      } else {
        const redirectTo = `${window.location.origin}/auth/callback?next=/onboarding`;
        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            emailRedirectTo: redirectTo,
            data: name.trim() ? { full_name: name.trim() } : undefined,
          },
        });
        if (error) {
          setErrorMessage(error.message);
          return;
        }
        if (data.session) {
          router.push("/onboarding");
          router.refresh();
          return;
        }
        setStatusMessage(
          "Account created! Check your email inbox for the Supabase confirmation link to finish signing in.",
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#08090F] px-5 py-16">
      {/* Ambient lighting */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="pathly-grid pathly-grid-mask absolute inset-0 opacity-55" />
        <div className="absolute top-1/4 left-1/3 h-80 w-80 rounded-full bg-[#8B5CF6]/16 blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/3 h-72 w-72 rounded-full bg-[#38BDF8]/12 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <PathlyLogo href="/" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A3AAC2] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
        </div>

        <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-6">
          {authUser ? (
            <div className="space-y-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#38BDF8]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h1 className="font-display text-2xl font-bold text-[#F4F5F8]">
                  You&apos;re signed in
                </h1>
                <p className="text-sm text-[#A3AAC2]">
                  Active account: <span className="text-[#F4F5F8] font-medium">{authUser.email}</span>
                </p>
                <p className="text-xs text-[#7D85A1]">
                  Your roadmap progress, bookmarks, and onboarding profile sync automatically to your Supabase account with Row-Level Security.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 pt-2">
                <ButtonLink href="/dashboard" variant="primary" size="md" className="w-full">
                  Go to Dashboard
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <Button
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={() => void signOut()}
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign out
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <h1 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#F4F5F8]">
                  {mode === "signin" ? "Sign in to Pathly" : "Create your Pathly account"}
                </h1>
                <p className="text-sm text-[#A3AAC2]">
                  {mode === "signin"
                    ? "Sign in with email to sync your personalised roadmap and progress across devices."
                    : "Create an account to save your roadmap, bookmarks, and completed milestones securely."}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Authentication mode"
                className="grid grid-cols-2 gap-1 rounded-xl border border-white/[0.08] bg-[#08090F]/70 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signin"}
                  onClick={() => {
                    setMode("signin");
                    setErrorMessage(null);
                    setStatusMessage(null);
                  }}
                  className={cn(
                    "rounded-lg py-2 text-xs font-medium transition-colors cursor-pointer",
                    mode === "signin"
                      ? "bg-white/[0.1] text-white"
                      : "text-[#8E96B2] hover:text-white",
                  )}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signup"}
                  onClick={() => {
                    setMode("signup");
                    setErrorMessage(null);
                    setStatusMessage(null);
                  }}
                  className={cn(
                    "rounded-lg py-2 text-xs font-medium transition-colors cursor-pointer",
                    mode === "signup"
                      ? "bg-white/[0.1] text-white"
                      : "text-[#8E96B2] hover:text-white",
                  )}
                >
                  Sign up
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" ? (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="auth-name"
                      className="block text-xs font-medium text-[#C8CEE2]"
                    >
                      Full name (optional)
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Alex Rivera"
                      className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] placeholder:text-[#7D85A1] focus:border-[#38BDF8]/60 focus:outline-none"
                    />
                  </div>
                ) : null}

                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-email"
                    className="block text-xs font-medium text-[#C8CEE2]"
                  >
                    Email address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@university.edu"
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] placeholder:text-[#7D85A1] focus:border-[#38BDF8]/60 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-medium text-[#C8CEE2]"
                  >
                    Password
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    autoComplete={mode === "signin" ? "current-password" : "new-password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Minimum 6 characters"
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#08090F]/80 px-3.5 text-sm text-[#F4F5F8] placeholder:text-[#7D85A1] focus:border-[#38BDF8]/60 focus:outline-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={loading || !authConfigured}
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  {loading
                    ? "Please wait…"
                    : mode === "signin"
                      ? "Sign in with Email"
                      : "Create Account"}
                </Button>
              </form>

              {errorMessage ? (
                <div
                  role="alert"
                  className="rounded-xl border border-pink-400/35 bg-pink-500/12 px-4 py-3 text-xs leading-relaxed text-pink-100"
                >
                  {errorMessage}
                </div>
              ) : null}

              {statusMessage ? (
                <div
                  role="status"
                  className="rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-4 py-3 text-xs leading-relaxed text-sky-100"
                >
                  {statusMessage}
                </div>
              ) : null}

              {!authConfigured ? (
                <PhaseNotice
                  phase="Setup Required"
                  title="Supabase env vars not detected"
                  description="Copy .env.example to .env.local, add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, run supabase/schema.sql, and restart the dev server. Until then, Pathly works in local browser mode."
                />
              ) : (
                <p className="text-center text-[11px] text-[#7D85A1]">
                  Protected by Supabase Auth &amp; Row-Level Security. Existing local progress syncs automatically on first sign-in.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
