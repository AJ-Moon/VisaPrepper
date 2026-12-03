"use client";

import Image from "next/image";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const scenes = [
  ["applications", "The applications.", 2000],
  ["investment", "The investment.", 1500],
  ["waiting", "The waiting.", 1500],
  ["interview", "The interview.", 2000],
  ["end", "Make it count.", 2000],
] as const;

export function CampaignFilm() {
  const frame = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});
  const last = current === scenes.length - 1;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    let onscreen = true;
    const visibility = () => setVisible(onscreen && !document.hidden);
    visibility();
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      visibility();
    }, { threshold: 0.2 }) : null;
    if (frame.current) observer?.observe(frame.current);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
      observer?.disconnect();
    };
  }, []);
  const playing = visible && !paused && !reduced;
  useEffect(() => {
    if (!playing || last || (current < scenes.length - 2 && !loaded[current + 1])) return;
    const timer = window.setTimeout(() => setCurrent(current + 1), scenes[current][2]);
    return () => window.clearTimeout(timer);
  }, [current, last, loaded, playing]);

  return <figure className="campaign-film" ref={frame} data-playing={playing} aria-label="Illustrative visa preparation photo sequence">
    {scenes.map(([file, line], index) => (index <= current + 1) && <div key={file} className="campaign-shot" data-scene={file} data-current={current === index} aria-hidden={current !== index}>
      {file !== "end" && <Image src={'/images/campaign/' + file + '.webp'} fill sizes="(min-width: 1400px) 620px, (min-width: 768px) 46vw, 92vw" alt="" preload={index === 0} loading={index === 0 ? undefined : "eager"} onLoad={() => setLoaded(previous => ({...previous, [index]: true}))} />}
      {file === "end" ? <div className="campaign-signature"><span>VisaPrepper</span><strong>Make it <em>count.</em></strong><small>Practise before it matters.</small></div> : <strong><span>{line}</span></strong>}
    </div>)}
    <figcaption className="campaign-film-caption">Illustrative scenes</figcaption>
    <div className="campaign-controls">
      <div className="flex flex-1 gap-1" aria-label="Select a scene">
        {scenes.map(([, line], index) => <button key={line} type="button" className="scene-cue" aria-label={'Show scene ' + (index + 1) + ': ' + line} aria-pressed={current === index} onClick={() => { setPaused(true); setCurrent(index); }}><span /></button>)}
      </div>
      {!reduced && <button type="button" className="scene-toggle" aria-label={last ? "Replay photo sequence" : paused ? "Resume photo sequence" : "Pause photo sequence"} onClick={() => {
        if (last) { setCurrent(0); setPaused(false); } else setPaused(!paused);
      }}>{last ? <RotateCcw size={17}/> : paused ? <Play size={17}/> : <Pause size={17}/>}</button>}
    </div>
  </figure>;
}
