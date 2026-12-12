/**
 * The pastel palette used for dashboard tiles (cream page, soft colour blocks, one dark "hero" tile).
 * Every entry has a dark-mode pair so the tiles stay readable in dark theme.
 */
export const PASTEL = {
  ink: "bg-[#1f1d2e] text-white dark:bg-[#0f0e1a] dark:ring-1 dark:ring-white/10",
  lavender: "bg-[#e7e3fb] text-[#1f1d2e] dark:bg-[#2c2850] dark:text-white",
  mint: "bg-[#d8f2e5] text-[#1f1d2e] dark:bg-[#1d3a2f] dark:text-white",
  sky: "bg-[#dbe8fb] text-[#1f1d2e] dark:bg-[#1d2e48] dark:text-white",
  butter: "bg-[#fdf0c2] text-[#1f1d2e] dark:bg-[#3b3319] dark:text-white",
  blush: "bg-[#fbdee7] text-[#1f1d2e] dark:bg-[#42222d] dark:text-white",
  sage: "bg-[#e4eed6] text-[#1f1d2e] dark:bg-[#2b3820] dark:text-white",
  peach: "bg-[#fde3d3] text-[#1f1d2e] dark:bg-[#43281c] dark:text-white",
} as const;
export type PastelKey = keyof typeof PASTEL;
export const PASTEL_ORDER: PastelKey[] = ["lavender", "mint", "sky", "butter", "blush", "sage", "peach"];

/** Solid swatches for small letter/icon tiles (white glyph on top). */
export const SOLID = ["#6d5bd0", "#c4573a", "#2b8a63", "#c2457a", "#3471c4", "#d08a1e", "#1f8a96", "#4f5bd5"] as const;
export const solidFor = (i: number) => SOLID[((i % SOLID.length) + SOLID.length) % SOLID.length];
