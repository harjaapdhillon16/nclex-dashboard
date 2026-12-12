"use client";

import { useRef, useState } from "react";
import { ListVideo, ScrollText } from "lucide-react";
import type { VideoMeta } from "@/lib/db/schema";
import { fmtTime, videoSource } from "@/lib/video";

/** Plays an uploaded file, YouTube or Vimeo video with chapters, captions, speed control and transcript. */
export function VideoPlayer({ url, title, meta }: { url: string; title: string; meta?: VideoMeta | null }) {
  const src = videoSource(url);
  const ref = useRef<HTMLVideoElement>(null);
  const [start, setStart] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [tab, setTab] = useState<"chapters" | "transcript">(meta?.chapters?.length ? "chapters" : "transcript");
  if (!src) return null;
  const chapters = meta?.chapters ?? [];

  const seek = (s: number) => {
    if (src.provider === "file" && ref.current) {
      ref.current.currentTime = s;
      void ref.current.play();
    } else setStart(s);
  };

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl bg-black shadow-lg">
        {src.provider === "file" ? (
          <video ref={ref} src={src.url} controls playsInline preload="metadata" poster={meta?.thumbnail} className="aspect-video w-full" onRateChange={(e) => setSpeed(e.currentTarget.playbackRate)}>
            {meta?.captionsUrl && <track kind="captions" src={meta.captionsUrl} srcLang={meta.captionsLang ?? "en"} label={meta.captionsLang?.toUpperCase() ?? "English"} default />}
          </video>
        ) : (
          <iframe
            key={start}
            title={title}
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            src={
              src.provider === "youtube"
                ? `https://www.youtube-nocookie.com/embed/${src.id}?rel=0&modestbranding=1${start ? `&start=${start}&autoplay=1` : ""}`
                : `https://player.vimeo.com/video/${src.id}?dnt=1${start ? `&autoplay=1#t=${start}s` : ""}`
            }
          />
        )}
      </div>
      {src.provider === "file" && (
        <div className="flex items-center gap-1 text-xs">
          <span className="muted">Speed</span>
          {[0.75, 1, 1.25, 1.5, 2].map((r) => (
            <button key={r} type="button" onClick={() => ref.current && (ref.current.playbackRate = r)} className={`chip text-[11px] ${speed === r ? "bg-accent text-white" : ""}`}>{r}×</button>
          ))}
        </div>
      )}
      {(chapters.length > 0 || meta?.transcript) && (
        <div className="rounded-2xl border border-border">
          <div className="flex gap-1 border-b border-border p-1.5 text-xs font-semibold">
            {chapters.length > 0 && (
              <button type="button" onClick={() => setTab("chapters")} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${tab === "chapters" ? "bg-accent-subtle text-accent" : "muted"}`}><ListVideo className="h-3.5 w-3.5" /> Chapters</button>
            )}
            {meta?.transcript && (
              <button type="button" onClick={() => setTab("transcript")} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 ${tab === "transcript" ? "bg-accent-subtle text-accent" : "muted"}`}><ScrollText className="h-3.5 w-3.5" /> Transcript</button>
            )}
          </div>
          {tab === "chapters" ? (
            <ol className="max-h-72 overflow-auto p-1.5">
              {chapters.map((c) => (
                <li key={c.at}>
                  <button type="button" onClick={() => seek(c.at)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted">
                    <span className="w-12 shrink-0 font-mono text-xs text-accent">{fmtTime(c.at)}</span>
                    <span>{c.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <div className="max-h-72 overflow-auto whitespace-pre-line p-4 text-sm leading-6">{meta?.transcript}</div>
          )}
        </div>
      )}
    </div>
  );
}
