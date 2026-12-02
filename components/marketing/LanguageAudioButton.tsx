"use client";

import { useEffect, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";

let activeSample: HTMLAudioElement | undefined;

function stopSample(player: HTMLAudioElement) {
  if (activeSample === player) activeSample = undefined;
  player.pause();
  player.currentTime = 0;
}

export function LanguageAudioButton({ language, src }: { language: string; src: string }) {
  const sample = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const player = sample.current;
    return () => {
      if (player && activeSample === player) stopSample(player);
    };
  }, []);

  async function togglePlayback() {
    const player = sample.current;
    if (!player) return;

    if (activeSample === player || !player.paused) {
      stopSample(player);
      setPlaying(false);
      return;
    }

    if (activeSample) stopSample(activeSample);
    activeSample = player;
    setUnavailable(false);
    setPlaying(true);

    if (player.error) player.load();
    try {
      await player.play();
    } catch {
      if (activeSample !== player) return;
      activeSample = undefined;
      setPlaying(false);
      setUnavailable(true);
    }
  }

  function resetPlayback() {
    const player = sample.current;
    if (!player?.paused && !player?.ended) return;
    if (activeSample === player) activeSample = undefined;
    setPlaying(false);
  }

  return (
    <div className="mt-auto w-full pt-4">
      <audio ref={sample} preload="none" src={src} onPause={resetPlayback} onEnded={resetPlayback} />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={`${playing ? "Stop" : "Listen to"} the ${language} sample`}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/20 bg-sage-soft px-3.5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-marigold-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        {playing ? <Square className="size-3.5 fill-current" aria-hidden="true" /> : <Volume2 className="size-4" aria-hidden="true" />}
        {playing ? "Stop" : "Listen"}
      </button>
      {unavailable && <p role="status" className="mt-2 text-xs text-muted-foreground">Audio couldn’t play. Try again.</p>}
    </div>
  );
}
