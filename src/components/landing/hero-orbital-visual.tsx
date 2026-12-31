"use client";

import { motion } from "framer-motion";
import { Compass, FolderKanban, Map, MessageSquareCode } from "lucide-react";

const ORBIT_NODES = [
  {
    id: "discover",
    label: "Discover Tools",
    sub: "8 task categories",
    icon: Compass,
    position: "top-[10%] left-[4%] sm:left-[6%]",
    accent: "text-[#38BDF8] border-[#38BDF8]/30 bg-[#38BDF8]/12",
    delay: 0.25,
  },
  {
    id: "roadmap",
    label: "Career Roadmap",
    sub: "Guided sequence",
    icon: Map,
    position: "top-[16%] right-[0%] sm:right-[2%]",
    accent: "text-violet-300 border-[#8B5CF6]/35 bg-[#8B5CF6]/15",
    delay: 0.38,
  },
  {
    id: "tutor",
    label: "AI Tutor",
    sub: "Interactive practice",
    icon: MessageSquareCode,
    position: "bottom-[18%] left-[0%] sm:left-[2%]",
    accent: "text-pink-300 border-[#EC4899]/30 bg-[#EC4899]/14",
    delay: 0.5,
  },
  {
    id: "portfolio",
    label: "Portfolio",
    sub: "Shipped artifacts",
    icon: FolderKanban,
    position: "bottom-[10%] right-[4%] sm:right-[6%]",
    accent: "text-[#38BDF8] border-[#38BDF8]/30 bg-[#38BDF8]/12",
    delay: 0.62,
  },
];

export function HeroOrbitalVisual() {
  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center select-none"
      aria-label="Abstract 3D orbital illustration showing Pathly's four-stage AI learning loop: Discover Tools, Career Roadmap, AI Tutor, and Portfolio"
      role="img"
    >
      {/* Layered volumetric neon aura */}
      <div
        aria-hidden="true"
        className="animate-pulse-soft absolute inset-[14%] rounded-full bg-gradient-to-tr from-[#8B5CF6]/28 via-[#38BDF8]/18 to-[#EC4899]/20 blur-[68px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[28%] rounded-full bg-[#38BDF8]/15 blur-[42px]"
      />

      {/* Precision tilted 3D orbital stage */}
      <div
        aria-hidden="true"
        className="relative h-full w-full"
        style={{ perspective: "1100px" }}
      >
        {/* Horizon depth disc */}
        <div
          className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
          style={{
            transform: "translate(-50%, -50%) rotateX(68deg) rotateZ(-14deg)",
            background:
              "radial-gradient(circle at center, rgba(139,92,246,0.12) 0%, rgba(56,189,248,0.04) 42%, transparent 72%)",
          }}
        />

        {/* SVG Precision Astrolabe & Learning Path Vectors */}
        <svg
          viewBox="0 0 520 520"
          fill="none"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="ring-violet-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#EC4899" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="ring-cyan-fade" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
              <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
            </linearGradient>
            <radialGradient id="core-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#08090F" stopOpacity="0" />
            </radialGradient>
            <filter id="node-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft core radial haze */}
          <circle cx="260" cy="260" r="150" fill="url(#core-aura)" />

          {/* Outer reference compass ring */}
          <circle
            cx="260"
            cy="260"
            r="214"
            stroke="rgba(255,255,255,0.065)"
            strokeWidth="1"
            strokeDasharray="3 8"
          />

          {/* Subtle cardinal ticks */}
          <g stroke="rgba(255,255,255,0.16)" strokeWidth="1.2">
            <line x1="260" y1="36" x2="260" y2="52" />
            <line x1="260" y1="468" x2="260" y2="484" />
            <line x1="36" y1="260" x2="52" y2="260" />
            <line x1="468" y1="260" x2="484" y2="260" />
          </g>

          {/* Tilted elliptical orbit 1 — Violet/Cyan/Pink */}
          <g transform="rotate(-24 260 260)">
            <ellipse
              cx="260"
              cy="260"
              rx="208"
              ry="84"
              stroke="url(#ring-violet-cyan)"
              strokeWidth="1.4"
              opacity="0.8"
            />
            <ellipse
              cx="260"
              cy="260"
              rx="176"
              ry="68"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
          </g>

          {/* Tilted elliptical orbit 2 — Counter-plane */}
          <g transform="rotate(32 260 260)">
            <ellipse
              cx="260"
              cy="260"
              rx="196"
              ry="74"
              stroke="url(#ring-cyan-fade)"
              strokeWidth="1.25"
              opacity="0.85"
            />
          </g>

          {/* Tilted elliptical orbit 3 — Steep pink/violet accent */}
          <g transform="rotate(86 260 260)">
            <ellipse
              cx="260"
              cy="260"
              rx="168"
              ry="58"
              stroke="rgba(236,72,153,0.32)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
          </g>

          {/* Central luminous spiral learning arc */}
          <path
            d="M 118 338 C 148 228, 224 146, 316 140 C 378 136, 408 176, 396 226"
            stroke="url(#ring-violet-cyan)"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.92"
          />

          {/* Glowing path milestone dots */}
          <circle cx="118" cy="338" r="5" fill="#EC4899" filter="url(#node-glow)" />
          <circle cx="204" cy="186" r="4.5" fill="#8B5CF6" filter="url(#node-glow)" />
          <circle cx="316" cy="140" r="5" fill="#38BDF8" filter="url(#node-glow)" />
          <circle cx="396" cy="226" r="4.5" fill="#C4B5FD" filter="url(#node-glow)" />

          {/* Subtle cross-hair reticle inside core */}
          <circle
            cx="260"
            cy="260"
            r="96"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
          />
          <circle
            cx="260"
            cy="260"
            r="68"
            stroke="rgba(139,92,246,0.28)"
            strokeWidth="1.2"
          />
        </svg>

        {/* Slowly orbiting ring accents (disabled automatically under prefers-reduced-motion) */}
        <div className="animate-orbit-slow absolute inset-[11%] rounded-full">
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_16px_3px_rgba(56,189,248,0.8)]" />
        </div>
        <div className="animate-orbit-medium absolute inset-[21%] rounded-full">
          <span className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#EC4899] shadow-[0_0_14px_2px_rgba(236,72,153,0.75)]" />
        </div>
        <div className="animate-orbit-fast absolute inset-[31%] rounded-full">
          <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[#C4B5FD] shadow-[0_0_12px_2px_rgba(139,92,246,0.85)]" />
        </div>

        {/* Central Glass Prism Core */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-36 sm:w-36"
        >
          {/* Outer faceted halo */}
          <div
            className="absolute inset-0 rotate-45 rounded-[28px] border border-white/14 bg-gradient-to-br from-[#8B5CF6]/20 via-[#0E1120]/80 to-[#38BDF8]/18 backdrop-blur-xl"
            style={{
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.22), 0 0 60px -10px rgba(139,92,246,0.5)",
            }}
          />
          {/* Inner jewel */}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-[#0B0D18]/90 shadow-[inset_0_0_24px_rgba(56,189,248,0.18)] sm:h-22 sm:w-22">
            <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
              <path
                d="M6.5 23.5C6.5 16.0442 12.5442 10 20 10H25.5"
                stroke="url(#core-logo-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M21 5.5L26 10L21 14.5"
                stroke="#38BDF8"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="7" cy="23.5" r="2.8" fill="#8B5CF6" />
              <circle cx="14.5" cy="11.5" r="1.8" fill="#EC4899" />
              <defs>
                <linearGradient
                  id="core-logo-grad"
                  x1="6.5"
                  y1="23.5"
                  x2="25.5"
                  y2="10"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#8B5CF6" />
                  <stop offset="0.55" stopColor="#38BDF8" />
                  <stop offset="1" stopColor="#EC4899" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </motion.div>

        {/* Orbital satellite cards */}
        {ORBIT_NODES.map((node, index) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: node.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`absolute ${node.position} z-10`}
            >
              <div
                className="glass-panel flex items-center gap-2.5 rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5 animate-float-slow"
                style={{ animationDelay: `${index * 1.15}s` }}
              >
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${node.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[#F4F5F8] sm:text-[13px]">
                    {node.label}
                  </p>
                  <p className="font-mono text-[10px] text-[#8E96B2]">
                    {node.sub}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
