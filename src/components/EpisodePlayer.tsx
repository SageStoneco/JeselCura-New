"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

const SPEEDS = [1, 1.25, 1.5, 2] as const;

function clock(total: number) {
  if (!Number.isFinite(total) || total < 0) return "0:00";
  const s = Math.floor(total % 60);
  const m = Math.floor((total / 60) % 60);
  const h = Math.floor(total / 3600);
  const mm = h ? String(m).padStart(2, "0") : String(m);
  return `${h ? `${h}:` : ""}${mm}:${String(s).padStart(2, "0")}`;
}

/**
 * On-site player for one episode, streaming the MP3 from the podcast host.
 * Nothing downloads until Play (preload="none"); the feed's duration fills the
 * timeline until the audio reports its own. Lock-screen and headphone controls
 * come from the Media Session API where the browser has it.
 */
export function EpisodePlayer({
  src,
  type = "audio/mpeg",
  title,
  artwork,
  durationSeconds,
  slug,
}: {
  src: string;
  type?: string;
  title: string;
  artwork?: string | null;
  durationSeconds?: number | null;
  slug: string;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(durationSeconds ?? 0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [error, setError] = useState(false);
  const started = useRef(false);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      setLoading(audio.readyState < 3);
      audio.play().catch(() => setError(true));
      if (!started.current) {
        started.current = true;
        trackEvent("podcast_play", { episode: slug });
      }
    } else {
      audio.pause();
    }
  }, [slug]);

  const skip = useCallback((delta: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.min(Math.max(audio.currentTime + delta, 0), audio.duration || duration || 0);
  }, [duration]);

  useEffect(() => {
    if (!playing || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title,
      artist: "Jess",
      album: "Young & Adulting",
      artwork: artwork ? [{ src: artwork, sizes: "512x512", type: "image/jpeg" }] : [],
    });
    navigator.mediaSession.setActionHandler("seekbackward", () => skip(-15));
    navigator.mediaSession.setActionHandler("seekforward", () => skip(30));
  }, [playing, title, artwork, skip]);

  const remaining = Math.max((duration || 0) - current, 0);
  const progress = duration ? (current / duration) * 100 : 0;

  return (
    <div className="rounded-[22px] bg-pod-sea p-5 text-pod-pearl sm:p-6" role="group" aria-label={`Audio player: ${title}`}>
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          trackEvent("podcast_complete", { episode: slug });
        }}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onCanPlay={() => setLoading(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => Number.isFinite(e.currentTarget.duration) && setDuration(e.currentTarget.duration)}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
      >
        <source src={src} type={type} />
      </audio>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause episode" : "Play episode"}
          className="flex size-16 shrink-0 items-center justify-center rounded-full bg-pod-mango text-pod-sea shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pod-mango active:scale-95"
        >
          {loading && playing ? (
            <span aria-hidden className="size-6 animate-spin rounded-full border-[3px] border-pod-sea border-t-transparent" />
          ) : playing ? (
            <svg aria-hidden viewBox="0 0 24 24" className="size-7 fill-current"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          ) : (
            <svg aria-hidden viewBox="0 0 24 24" className="ml-1 size-7 fill-current"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>
          )}
        </button>

        <div className="min-w-0 flex-1">
          <label htmlFor={`seek-${slug}`} className="sr-only">Seek</label>
          <input
            id={`seek-${slug}`}
            type="range"
            min={0}
            max={Math.max(duration, 1)}
            step={1}
            value={Math.min(current, duration || 0)}
            onChange={(e) => {
              const audio = audioRef.current;
              if (audio) audio.currentTime = Number(e.target.value);
              setCurrent(Number(e.target.value));
            }}
            aria-valuetext={`${clock(current)} of ${clock(duration)}`}
            className="pod-seek w-full"
            style={{ ["--p" as string]: `${progress}%` }}
          />
          <div className="mt-1 flex justify-between font-mono text-xs tabular-nums text-pod-pearl/80">
            <span>{clock(current)}</span>
            <span aria-label="Time remaining">-{clock(remaining)}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => skip(-15)} className="pod-chip" aria-label="Back 15 seconds">
          &minus;15s
        </button>
        <button type="button" onClick={() => skip(30)} className="pod-chip" aria-label="Forward 30 seconds">
          +30s
        </button>
        <button
          type="button"
          onClick={() => {
            const next = (speedIndex + 1) % SPEEDS.length;
            setSpeedIndex(next);
            if (audioRef.current) audioRef.current.playbackRate = SPEEDS[next];
          }}
          className="pod-chip tabular-nums"
          aria-label={`Playback speed ${SPEEDS[speedIndex]}x, change speed`}
        >
          {SPEEDS[speedIndex]}&times;
        </button>
        {error ? (
          <p role="alert" className="ml-auto text-sm text-pod-mango">
            This episode won&rsquo;t play here right now.{" "}
            <a href={src} target="_blank" rel="noopener" className="underline decoration-pod-coral decoration-2 underline-offset-4">Open the audio file</a>
          </p>
        ) : null}
      </div>
    </div>
  );
}
