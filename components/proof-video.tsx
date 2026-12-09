"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { VIDEO_CONFIG } from "@/lib/config";

type State = "idle" | "playing" | "error";

export function ProofVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<State>("idle");

  const play = async () => {
    const v = videoRef.current;
    if (!v) return;
    setState("playing");
    try {
      await v.play();
    } catch {
      setState("idle");
    }
  };

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-hairline bg-surface shadow-2xl shadow-black/60">
      <video
        ref={videoRef}
        className="absolute inset-0 size-full object-cover"
        src={VIDEO_CONFIG.src}
        poster={VIDEO_CONFIG.poster}
        playsInline
        preload="metadata"
        controls={state === "playing"}
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture
        onEnded={() => setState("idle")}
        onError={() => setState("error")}
        aria-label="45-second live air-gap proof video"
      />

      {state !== "playing" && (
        <div className="absolute inset-0">
          {/* Matte scrim — keeps any first frame quiet behind the overlay */}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50" />

          {/* Viewfinder corner marks */}
          <ViewfinderMarks />

          {/* Top-left badge */}
          <span className="micro-label absolute left-4 top-4 rounded-[5px] border border-white/10 bg-black/40 px-2 py-0.5 text-[9.5px] tracking-[0.1em] text-ink-secondary backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[11px] sm:tracking-[0.14em] lg:left-5 lg:top-5">
            Live Air-Gap Proof · 0:45
          </span>

          {/* Center play */}
          {state === "idle" ? (
            <button
              type="button"
              onClick={play}
              aria-label="Play 45-second air-gap proof video"
              className="group absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 sm:size-16 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-all duration-150 ease-out hover:scale-[1.04] hover:border-white/30 hover:bg-white/15"
            >
              <Play
                aria-hidden
                className="ml-0.5 size-5 fill-ink text-ink transition-colors duration-150 group-hover:fill-white group-hover:text-white"
                strokeWidth={1.25}
              />
            </button>
          ) : (
            <p className="micro-label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-ink-muted">
              Footage shown live on your demo
            </p>
          )}

          {/* Bottom-left caption */}
          <span className="micro-label absolute bottom-3.5 left-4 right-4 truncate text-[9.5px] tracking-[0.1em] text-ink-secondary/80 sm:bottom-4 sm:text-[11px] sm:tracking-[0.14em] lg:bottom-5 lg:left-5">
            No SIM · Wi-Fi Off · Controlled via iPhone BLE
          </span>
        </div>
      )}
    </div>
  );
}

function ViewfinderMarks() {
  const base = "absolute size-3 border-white/15";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-2.5 hidden sm:block lg:inset-3.5">
      <span className={`${base} left-0 top-0 border-l border-t`} />
      <span className={`${base} right-0 top-0 border-r border-t`} />
      <span className={`${base} bottom-0 left-0 border-b border-l`} />
      <span className={`${base} bottom-0 right-0 border-b border-r`} />
    </div>
  );
}
