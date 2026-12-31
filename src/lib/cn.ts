export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function getAccentClasses(accent: "violet" | "cyan" | "pink") {
  switch (accent) {
    case "cyan":
      return {
        text: "text-sky-300",
        textStrong: "text-[#38BDF8]",
        bgSoft: "bg-[#38BDF8]/12",
        border: "border-[#38BDF8]/25",
        borderHover: "hover:border-[#38BDF8]/45",
        dot: "bg-[#38BDF8]",
        glow: "from-[#38BDF8]/20 via-[#38BDF8]/5 to-transparent",
        ring: "ring-[#38BDF8]/30",
      };
    case "pink":
      return {
        text: "text-pink-300",
        textStrong: "text-[#EC4899]",
        bgSoft: "bg-[#EC4899]/12",
        border: "border-[#EC4899]/25",
        borderHover: "hover:border-[#EC4899]/45",
        dot: "bg-[#EC4899]",
        glow: "from-[#EC4899]/20 via-[#EC4899]/5 to-transparent",
        ring: "ring-[#EC4899]/30",
      };
    case "violet":
    default:
      return {
        text: "text-violet-300",
        textStrong: "text-[#8B5CF6]",
        bgSoft: "bg-[#8B5CF6]/14",
        border: "border-[#8B5CF6]/28",
        borderHover: "hover:border-[#8B5CF6]/48",
        dot: "bg-[#8B5CF6]",
        glow: "from-[#8B5CF6]/24 via-[#8B5CF6]/6 to-transparent",
        ring: "ring-[#8B5CF6]/30",
      };
  }
}
