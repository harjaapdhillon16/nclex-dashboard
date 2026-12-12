import type { VideoChapter, VideoMeta } from "@/lib/db/schema";

export type VideoSource = { provider: "youtube"; id: string } | { provider: "vimeo"; id: string } | { provider: "file"; url: string } | null;

export function videoSource(url: string | null | undefined): VideoSource {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { provider: "youtube", id: yt[1] };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { provider: "vimeo", id: vm[1] };
  if (/\.(mp4|webm|m3u8)(\?|$)/i.test(url) || (url.startsWith("/api/media/") && /\.(mp4|webm)$/.test(url))) return { provider: "file", url };
  return null;
}

/** "0:00 Intro\n2:15 Assessment" → chapters. Accepts h:mm:ss, mm:ss or seconds. */
export function parseChapters(text: string): VideoChapter[] {
  return text
    .split("\n")
    .map((l) => l.trim().match(/^((?:\d+:)?\d{1,2}:\d{2}|\d+)\s*[-–—]?\s*(.+)$/))
    .filter((m): m is RegExpMatchArray => Boolean(m))
    .map((m) => ({ at: m[1].split(":").reduce((a, p) => a * 60 + Number(p), 0), title: m[2].trim().slice(0, 120) }))
    .sort((a, b) => a.at - b.at);
}
export const fmtTime = (s: number) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.floor(s % 60);
  return `${h ? `${h}:${String(m).padStart(2, "0")}` : m}:${String(sec).padStart(2, "0")}`;
};
export const chaptersText = (meta: VideoMeta | null | undefined) => (meta?.chapters ?? []).map((c) => `${fmtTime(c.at)} ${c.title}`).join("\n");
