"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { LessonScene } from "@/lib/video-lessons";

const TONES: Record<NonNullable<LessonScene["tone"]>, string> = {
  blue: "from-[#0b2a4a] via-[#123a6b] to-[#1b5ea8]",
  violet: "from-[#241447] via-[#3b1d68] to-[#5b21b6]",
  amber: "from-[#3a2410] via-[#6b3d12] to-[#b45309]",
  emerald: "from-[#062e2b] via-[#0b4f45] to-[#047857]",
  rose: "from-[#3b0b18] via-[#6b102a] to-[#be123c]",
};

function videoMode(src?: string | null): "direct" | "embed" | "none" {
  if (!src) return "none";
  if (/youtu\.be|youtube\.com|vimeo\.com/i.test(src)) return "embed";
  if (/\.(mp4|webm|ogg|m4v|mov)(\?|#|$)/i.test(src)) return "direct";
  return "none";
}

function embedUrl(src: string): string {
  try {
    const url = new URL(src);
    if (url.hostname.includes("youtu.be")) return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
    if (url.hostname.includes("youtube.com")) {
      const id = url.searchParams.get("v") ?? url.pathname.split("/").filter(Boolean).pop();
      return id ? `https://www.youtube.com/embed/${id}` : src;
    }
    if (url.hostname.includes("vimeo.com")) {
      const id = url.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : src;
    }
    return src;
  } catch {
    return src;
  }
}

/**
 * A self-contained AI animated lesson player. Nothing streams from a third-party
 * server: every scene is generated from the study-book content, so playback works
 * offline, on mobile and behind restrictive networks. If an admin supplies a real
 * MP4/WebM or a YouTube/Vimeo link, that is used instead.
 */
export function AIVideoLesson({
  title,
  scenes,
  src,
  compact = false,
}: {
  title: string;
  scenes: LessonScene[];
  src?: string | null;
  compact?: boolean;
}) {
  const mode = videoMode(src);
  if (mode === "direct") {
    return (
      <div className="overflow-hidden rounded-2xl border border-border bg-black shadow-sm">
        <video controls playsInline preload="metadata" className="aspect-video w-full bg-black" aria-label={`${title} video`}>
          <source src={src!} />
          Your browser cannot play this video. The animated lesson is available below.
        </video>
        <div className="flex items-center justify-between gap-2 bg-surface px-3 py-2 text-[11px] muted">
          <span>{title}</span>
          <span>Video lesson</span>
        </div>
      </div>
    );
  }
  if (mode === "embed") {
    return (
      <div className="overflow-hidden rounded-2xl border border-border bg-black shadow-sm">
        <iframe
          src={embedUrl(src!)}
          title={`${title} video`}
          className="aspect-video w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return <AnimatedScenes title={title} scenes={scenes} compact={compact} />;
}

function AnimatedScenes({ title, scenes, compact }: { title: string; scenes: LessonScene[]; compact: boolean }) {
  const safeScenes = scenes.length ? scenes : [{ kicker: "AI animated lesson", title, lines: ["Lesson content is being prepared."], tone: "blue" as const }];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [narration, setNarration] = useState(true);
  const [finished, setFinished] = useState(false);
  const [speechAvailable, setSpeechAvailable] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const scene = safeScenes[Math.min(index, safeScenes.length - 1)]!;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSpeechAvailable(typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined");
  }, []);

  useEffect(() => {
    if (!playing) return;
    const duration = (scene.seconds ?? 10) * 1000;
    const start = Date.now() - (progress / 100) * duration;
    const timer = window.setInterval(() => {
      const next = Math.min(100, ((Date.now() - start) / duration) * 100);
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(timer);
        if (index < safeScenes.length - 1) {
          setIndex((i) => i + 1);
          setProgress(0);
        } else {
          setPlaying(false);
          setFinished(true);
        }
      }
    }, 100);
    return () => window.clearInterval(timer);
    // progress intentionally omitted: the interval reads it once at start
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, index, scene.seconds, safeScenes.length]);

  useEffect(() => {
    if (!speechAvailable || !narration || !playing) return;
    try {
      window.speechSynthesis.cancel();
      const text = `${scene.title}. ${scene.lines.join(". ")}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    } catch {
      /* narration is optional */
    }
    return () => {
      try {
        window.speechSynthesis.cancel();
      } catch {
        /* ignore */
      }
    };
  }, [index, playing, narration, speechAvailable, scene.lines, scene.title]);

  function go(next: number) {
    setIndex(Math.max(0, Math.min(safeScenes.length - 1, next)));
    setProgress(0);
    setFinished(false);
  }
  function toggle() {
    if (finished) {
      setIndex(0);
      setProgress(0);
      setFinished(false);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  }
  async function fullscreen() {
    try {
      await ref.current?.requestFullscreen?.();
    } catch {
      /* fullscreen may be disabled by the browser */
    }
  }

  const tone = TONES[scene.tone ?? "blue"];
  const duration = safeScenes.reduce((n, s) => n + (s.seconds ?? 10), 0);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-border bg-[#071a33] text-white shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2 text-[11px] font-semibold text-white/80">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" /> AI animated lesson
        </span>
        <span className="tabular-nums text-white/55">
          {index + 1} / {safeScenes.length} · {Math.round(duration / 60)} min
        </span>
      </div>

      <div className={`relative isolate overflow-hidden bg-gradient-to-br ${tone} ${compact ? "aspect-[16/9] min-h-[220px]" : "aspect-video min-h-[300px]"}`}>
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="qx-dots pointer-events-none absolute inset-0 opacity-40" />
        <div key={index} className="qx-scene relative flex h-full flex-col justify-center px-5 py-6 sm:px-10 sm:py-9">
          <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60 sm:text-[11px]">{scene.kicker}</div>
          <h3 className="mt-2 max-w-3xl text-xl font-extrabold leading-tight tracking-tight sm:text-3xl">{scene.title}</h3>
          <ul className="mt-4 max-w-3xl space-y-2 text-[13px] leading-relaxed text-white/85 sm:text-[15px]">
            {scene.lines.slice(0, 6).map((line, i) => (
              <li key={`${line}-${i}`} className="qx-scene-line flex gap-2.5" style={{ animationDelay: `${120 + i * 110}ms` }}>
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300/90" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
        {finished && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#071a33]/80 p-6 text-center backdrop-blur-sm">
            <Sparkles className="h-8 w-8 text-amber-300" />
            <div>
              <div className="text-xl font-extrabold">Lesson complete</div>
              <p className="mt-1 text-xs text-white/65">Now read the full study-book chapter and answer the topic questions.</p>
            </div>
            <button type="button" onClick={toggle} className="btn btn-sm bg-white text-[#0b2447] hover:bg-white/90">
              <RotateCcw className="h-3.5 w-3.5" /> Replay lesson
            </button>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
          <div className="h-full bg-amber-300 transition-[width] duration-100" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#071a33] px-2.5 py-2">
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="rounded-lg p-2 text-white/80 hover:bg-white/10 disabled:opacity-30" aria-label="Previous scene">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={toggle} className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#0b2447] hover:bg-white/90" aria-label={playing ? "Pause lesson" : "Play lesson"}>
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "Pause" : finished ? "Replay" : "Play"}
          </button>
          <button type="button" onClick={() => go(index + 1)} disabled={index >= safeScenes.length - 1} className="rounded-lg p-2 text-white/80 hover:bg-white/10 disabled:opacity-30" aria-label="Next scene">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setNarration((n) => !n)} className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold text-white/70 hover:bg-white/10" aria-pressed={narration}>
            {narration ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            {narration ? "Narration on" : "Muted"}
          </button>
          <button type="button" onClick={() => void fullscreen()} className="rounded-lg p-2 text-white/70 hover:bg-white/10" aria-label="Full screen">
            <Maximize className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="flex w-full items-center gap-1 pt-1 sm:w-auto sm:pt-0">
          {safeScenes.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Scene ${i + 1}: ${s.title}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-1.5 flex-1 rounded-full sm:w-4 sm:flex-none ${i === index ? "bg-amber-300" : i < index ? "bg-white/60" : "bg-white/20"}`}
            />
          ))}
        </div>
      </div>
      <p className="px-3.5 py-2 text-[10px] leading-snug text-white/40">
        Generated from the study-book content. {speechAvailable ? "Narration uses your device's speech voice; toggle it off at any time." : "Voice narration is not available in this browser; the scenes play silently."}
      </p>
    </div>
  );
}
