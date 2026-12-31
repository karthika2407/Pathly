import {
  BarChart3,
  Clapperboard,
  Code2,
  Microscope,
  Palette,
  PenTool,
  Presentation,
  Workflow,
} from "lucide-react";
import type { ToolCategory } from "@/types/pathly";

interface CategoryIconProps {
  name: ToolCategory["iconName"];
  className?: string;
}

export function CategoryIcon({ name, className = "h-5 w-5" }: CategoryIconProps) {
  switch (name) {
    case "Code2":
      return <Code2 className={className} aria-hidden="true" />;
    case "Presentation":
      return <Presentation className={className} aria-hidden="true" />;
    case "Palette":
      return <Palette className={className} aria-hidden="true" />;
    case "Microscope":
      return <Microscope className={className} aria-hidden="true" />;
    case "Workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "PenTool":
      return <PenTool className={className} aria-hidden="true" />;
    case "BarChart3":
      return <BarChart3 className={className} aria-hidden="true" />;
    case "Clapperboard":
      return <Clapperboard className={className} aria-hidden="true" />;
  }
}
