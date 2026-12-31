import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginClient } from "@/components/app-views/login-client";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to Pathly with email to save your personalised roadmap and progress via Supabase.",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#08090F] text-sm text-[#A3AAC2]">
          Loading sign-in…
        </div>
      }
    >
      <LoginClient />
    </Suspense>
  );
}
