import type { Project } from "@/data/projects";

export const accentStyles: Record<
  Project["accent"],
  { ring: string; chip: string; glow: string; text: string }
> = {
  blue: {
    ring: "border-blue-400/25",
    chip: "border-blue-300/25 bg-blue-500/10 text-blue-200",
    glow: "shadow-[0_0_40px_rgba(59,130,246,0.18)]",
    text: "text-blue-300",
  },
  red: {
    ring: "border-red-400/25",
    chip: "border-red-300/25 bg-red-500/10 text-red-200",
    glow: "shadow-[0_0_40px_rgba(239,68,68,0.16)]",
    text: "text-red-300",
  },
  sky: {
    ring: "border-sky-400/25",
    chip: "border-sky-300/25 bg-sky-500/10 text-sky-200",
    glow: "shadow-[0_0_40px_rgba(56,189,248,0.16)]",
    text: "text-sky-300",
  },
};
