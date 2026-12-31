import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/ui/motion-provider";
import { PathlyStoreProvider } from "@/components/providers/pathly-store-provider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pathly — Master AI. Build Your Future.",
    template: "%s · Pathly",
  },
  description:
    "Discover AI tools, follow personalised career-based learning roadmaps, learn with an AI tutor, complete practical assignments, and build a portfolio that stands out.",
  keywords: [
    "AI learning platform",
    "AI tools for students",
    "career roadmaps",
    "AI tutor",
    "student portfolio",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#08090F] text-[#F4F5F8] font-sans overflow-x-hidden selection:bg-violet-500/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#131625] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:ring-2 focus:ring-violet-500 focus:outline-none"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <PathlyStoreProvider>{children}</PathlyStoreProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
