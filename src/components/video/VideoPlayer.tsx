"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, Pause, SpeakerHigh, SpeakerX, ArrowsOut, ArrowCounterClockwise, Hourglass } from "@phosphor-icons/react";
import type { Video } from "@/types";
import { formatDuration, getVideoTitle } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";

/* Poster-style video player: cream control bar with ink outlines and a haldi
   progress track, matching the rest of the site. Big round buttons so young
   children can tap them easily. */

interface VideoPlayerProps {
  video: Video;
  onViewTracked?: () => void;
}

const INK = "#3A2420";
const HALDI = "#E2A93B";
const CREAM = "#FFFBF3";

export default function VideoPlayer({ video, onViewTracked }: VideoPlayerProps) {
  // Prototype: videos without a file show only their cover image.
  if (!video.videoUrl) return <VideoCover video={video} />;
  return <Player video={video} onViewTracked={onViewTracked} />;
}

function VideoCover({ video }: { video: Video }) {
  const { language, t } = useLanguage();
  const title = getVideoTitle(video, language);
  return (
    <div className="relative aspect-video" style={{ backgroundColor: "var(--surface)" }}>
      {video.thumbnailUrl && (
        <Image src={video.thumbnailUrl} alt={title} fill priority sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" />
      )}
      <div
        className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 py-2.5 border-t-[1.5px] text-sm font-extrabold uppercase tracking-wider"
        style={{ backgroundColor: "var(--sindoor)", borderColor: INK, color: CREAM }}
      >
        <Hourglass size={16} weight="fill" />
        {t("video.comingSoon")}
      </div>
    </div>
  );
}

function Player({ video, onViewTracked }: VideoPlayerProps) {
  const { language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(video.duration);
  const [viewTracked, setViewTracked] = useState(false);
  const title = getVideoTitle(video, language);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) void el.play();
    else el.pause();
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    setTime(el.currentTime);
    // Count a view once 10% has been watched.
    if (!viewTracked && el.duration && el.currentTime / el.duration > 0.1) {
      setViewTracked(true);
      onViewTracked?.();
    }
  };

  const seek = (value: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = value;
    setTime(value);
  };

  const pct = length ? Math.min(100, (time / length) * 100) : 0;

  return (
    <div style={{ backgroundColor: CREAM }}>
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnailUrl || undefined}
          preload="metadata"
          playsInline
          className="w-full h-full object-contain cursor-pointer"
          onClick={togglePlay}
          onLoadedMetadata={(e) => setLength(e.currentTarget.duration || video.duration)}
          onTimeUpdate={handleTimeUpdate}
          onPlay={() => {
            setPlaying(true);
            setEnded(false);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setEnded(true);
          }}
          aria-label={title}
        />

        {/* Big centre button while paused */}
        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            className="group absolute inset-0 grid place-items-center bg-black/15 hover:bg-black/25 transition-colors"
            aria-label={ended ? "Watch again" : "Play video"}
          >
            <span
              className="grid place-items-center w-20 h-20 md:w-24 md:h-24 rounded-full border-[1.5px] transition-transform duration-300 group-hover:scale-105 group-active:scale-95"
              style={{ backgroundColor: HALDI, borderColor: INK, color: INK, boxShadow: `4px 4px 0 ${INK}` }}
            >
              {ended ? <ArrowCounterClockwise size={36} weight="bold" /> : <Play size={38} weight="fill" className="ml-1" />}
            </span>
          </button>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 px-4 py-3 border-t-[1.5px]" style={{ borderColor: INK, color: INK }}>
        <button
          type="button"
          onClick={togglePlay}
          className="grid place-items-center w-11 h-11 shrink-0 rounded-full border-[1.5px] transition-transform active:scale-95"
          style={{ borderColor: INK, backgroundColor: HALDI }}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause size={18} weight="fill" /> : <Play size={18} weight="fill" className="ml-0.5" />}
        </button>

        <span className="text-[12px] font-extrabold tabular-nums shrink-0">
          {formatDuration(Math.floor(time))} <span style={{ color: "var(--muted)" }}>/ {formatDuration(Math.floor(length))}</span>
        </span>

        {/* Progress: a native range input so it works with keyboard and touch */}
        <input
          type="range"
          min={0}
          max={length || 0}
          step={0.1}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Video progress"
          className="cc-progress flex-1 min-w-0"
          style={{ background: `linear-gradient(to right, ${HALDI} ${pct}%, color-mix(in srgb, ${INK} 12%, transparent) ${pct}%)` }}
        />

        <button
          type="button"
          onClick={toggleMute}
          className="grid place-items-center w-10 h-10 shrink-0 rounded-full border-[1.5px] transition-colors hover:bg-[color-mix(in_srgb,#E2A93B_30%,transparent)]"
          style={{ borderColor: INK }}
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? <SpeakerX size={17} weight="bold" /> : <SpeakerHigh size={17} weight="bold" />}
        </button>
        <button
          type="button"
          onClick={() => videoRef.current?.requestFullscreen()}
          className="grid place-items-center w-10 h-10 shrink-0 rounded-full border-[1.5px] transition-colors hover:bg-[color-mix(in_srgb,#E2A93B_30%,transparent)]"
          style={{ borderColor: INK }}
          aria-label="Full screen"
        >
          <ArrowsOut size={17} weight="bold" />
        </button>
      </div>
    </div>
  );
}
