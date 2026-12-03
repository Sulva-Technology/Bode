import type { ThemePreset } from "@/content/types";

/** Colours per preset, for the browser theme-color and generated images. */
export const PRESET_COLORS: Record<
  ThemePreset,
  { bg: string; bgRaised: string; fg: string; muted: string; accent: string; accentFg: string }
> = {
  "ink-bone": { bg: "#EFEAE0", bgRaised: "#E6E0D3", fg: "#141312", muted: "#6F6A62", accent: "#5E1A1D", accentFg: "#EFEAE0" },
  "midnight-brass": { bg: "#0D0F12", bgRaised: "#15181D", fg: "#ECE7DD", muted: "#8C8A85", accent: "#B8925A", accentFg: "#0D0F12" },
  "forest-linen": { bg: "#F4F1EA", bgRaised: "#EAE5DA", fg: "#10241C", muted: "#56635B", accent: "#1F5A43", accentFg: "#F4F1EA" },
};

/** Light text over photography (matches --on-image in globals.css). */
export const ON_IMAGE = "#F4F1EA";
export const ON_IMAGE_MUTED = "rgba(244, 241, 234, 0.8)";
export const OG_SCRIM = "linear-gradient(to top, rgba(8, 10, 9, 0.82), rgba(8, 10, 9, 0.15))";
