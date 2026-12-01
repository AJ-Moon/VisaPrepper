import Link from "next/link";
import { ArrowUpRight, AudioLines, MessageSquareText, Sparkles } from "lucide-react";

export function HeroFixVisual() {
  return (
    <div className="interview-stage relative min-w-0 overflow-hidden rounded-[1.75rem] border border-primary/15 p-3.5 text-primary-foreground shadow-2xl shadow-primary/20 sm:p-6">
      <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2 px-1 sm:px-0">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <AudioLines className="size-5 text-marigold" aria-hidden="true" />
          Interview feedback
        </div>
        <span className="rounded-full border border-white/25 px-2.5 py-1 text-xs text-primary-foreground/95">Illustrative sample</span>
      </div>
      <div className="relative rounded-2xl bg-background p-4 text-foreground sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Answer review · Funding</p>
        <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-primary sm:text-3xl">A clearer answer starts with specific details.</h2>
        <div className="mt-4 rounded-xl border bg-surface p-3.5 sm:mt-5 sm:p-4">
          <p className="flex items-center gap-2 text-xs font-semibold text-primary"><MessageSquareText className="size-4" aria-hidden="true" /> Your answer</p>
          <blockquote className="mt-2 leading-relaxed">“My father is sponsoring me.”</blockquote>
        </div>
        <div className="mt-3 border-l-[3px] border-marigold px-3 py-1 sm:px-4">
          <p className="flex items-center gap-2 text-xs font-semibold text-primary"><Sparkles className="size-4" aria-hidden="true" /> Personalised coaching</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Who will pay is clear. Compare the funds available with your tuition and living costs, and explain what the funds cover.</p>
        </div>
      </div>
      <Link className="relative mt-3 inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-marigold" href="/#interview-example">
        Explore the full interview report <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
