"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowRight, Play, Pause } from "lucide-react";

const beats = [1900, 2400, 800, 2400];
export function PracticeExchange() {
  const [stage, setStage] = useState(1);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setStage(stage + 1);
      if (stage + 1 === beats.length) setRunning(false);
    }, beats[stage]);
    return () => window.clearTimeout(timer);
  }, [running, stage]);

  const [interrupted, setInterrupted] = useState(false);
  function play() {
    if (running) { setRunning(false); setInterrupted(true); return; }
    if (!interrupted) setStage(0);
    setInterrupted(false);
    setRunning(true);
  }

  return <div className="campaign-exchange" data-stage={stage}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs font-bold uppercase tracking-widest text-marigold">Illustrative practice conversation</p>
      <button type="button" onClick={play} className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold">{running ? <Pause size={15}/> : <Play size={15}/>}{running ? "Pause exchange" : interrupted ? "Resume exchange" : "Play exchange"}</button>
    </div>
    <p className="mt-5 text-sm text-sage-soft">Interviewer <span className="exchange-meter" data-speaking={running && (stage === 0 || stage === 3)} aria-hidden="true"><i/><i/><i/><i/><i/></span></p>
    <p className="font-display text-2xl">Why did you choose this university?</p>
    <div style={{visibility:stage < 1 ? "hidden" : "visible"}}><p className="mt-4 text-sm text-sage-soft">Applicant</p><blockquote className="mt-1 border-l-2 border-marigold pl-4">“Because it has a good ranking and offers quality education.”</blockquote></div>
    <details className="campaign-reveal" open={stage >= 3}><summary onClick={e=>{e.preventDefault();setInterrupted(false);setRunning(false);setStage(stage >= 3 ? 1 : 3);}}>Reveal the follow-up <ArrowDownRight size={18}/></summary>
      <p className="mt-3 font-display text-xl">Which part of the programme <em className="text-marigold">fits your career plans?</em></p>
      <details className="campaign-reveal" open={stage >= 4}><summary onClick={e=>{e.preventDefault();setInterrupted(false);setRunning(false);setStage(stage >= 4 ? 3 : 4);}}>See the coaching <ArrowRight size={18}/></summary>
        <p className="mt-3 leading-relaxed">Name one course feature you researched. Explain why it matters to your plans.</p>
      </details>
    </details>
  </div>;
}
