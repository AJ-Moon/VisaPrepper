import Image from "next/image";
import { ArrowDownRight, ArrowRight, Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PreviewButton } from "./PreviewButton";

export function InterviewFilmCover() {
  return (
    <figure className="film-cover">
      <Image src="/images/video/interview-film-detail.webp" width={604} height={720} priority
        sizes="(min-width: 1024px) 460px, (min-width: 768px) 380px, 100vw"
        alt="A seated applicant holding her papers in the VisaPrepper demonstration film." />
      <figcaption>
        <p className="text-xs font-semibold uppercase tracking-widest text-marigold">A moment from the demonstration</p>
        <dl className="my-4 grid grid-cols-2 gap-4 border-b border-white/25 pb-4">
          <div><dt className="text-xs text-sage-soft">Sponsor on the form</dt><dd className="mt-1 font-display text-xl">Father</dd></div>
          <div className="border-l border-white/25 pl-4"><dt className="text-xs text-sage-soft">Spoken answer</dt><dd className="mt-1 font-display text-xl">Uncle</dd></div>
        </dl>
        <a href="#full-interview-video" className="group flex items-center justify-between gap-4 text-lg font-semibold">
          Watch the demonstration
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-marigold text-primary-hover transition-colors group-hover:bg-marigold-soft"><Play size={18} fill="currentColor" aria-hidden="true"/></span>
        </a>
      </figcaption>
    </figure>
  );
}

const concerns = [
  ["What if you go blank?", "You’ve practised your opening line. Then a follow-up takes the conversation somewhere else."],
  ["What if they ask why?", "You can name the university. Explaining why this course fits your plans takes a different answer."],
  ["What if something doesn’t match?", "You describe help from family, but your application says you’ll pay for the trip yourself."],
  ["What if you’ve missed something?", "You’ve watched other interviews. You still haven’t heard how your own answers sound."],
];

export function ApplicantConcerns() {
  return <section className="border-y bg-surface"><Container className="grid gap-8 py-14 md:grid-cols-[0.85fr_1.15fr] md:gap-16 sm:py-20">
    <div><h2 className="campaign-heading">You’ve prepared your answers. But have you actually practised them?</h2>
      <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">Knowing what you want to say and finding the words when someone asks are two different things.</p></div>
    <dl>{concerns.map(([question, answer]) => <div key={question} className="border-t py-4 first:border-primary">
      <dt className="font-display text-xl font-semibold text-primary">{question}</dt><dd className="mt-1 max-w-lg text-sm leading-relaxed text-muted-foreground">{answer}</dd>
    </div>)}</dl>
  </Container></section>;
}

export function PreparationStakes() {
  return <section className="campaign-stakes"><Container className="grid items-end gap-6 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
    <h2 className="font-display text-4xl font-medium leading-tight sm:text-5xl">Think about everything you’ve already invested.</h2>
    <div className="border-l-2 border-marigold pl-5"><p className="max-w-md leading-relaxed">The forms and fees. The months of waiting. Maybe a university deposit, a trip you’ve planned, or someone you’ve waited a long time to see.</p>
    <p className="mt-4 font-semibold text-marigold">Don’t let interview preparation be an afterthought.</p></div>
  </Container></section>;
}

export function FollowUpStory() {
  return <section id="unexpected-follow-up" className="scroll-mt-24 border-y bg-sage-soft">
    <Container className="grid items-start gap-9 py-14 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div><p className="section-eyebrow text-sm font-semibold text-primary">Inside an F-1 interview</p>
      <h2 className="campaign-heading mt-4">You prepared for the first question. Did you prepare for the second?</h2>
      <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">Read the exchange. What would you say if the interviewer asked you to be more specific?</p>
      <div className="mt-6"><PreviewButton label="Try Your Own Interview Free" category="F1"/></div></div>
      <div className="campaign-exchange">
        <p className="text-xs font-bold uppercase tracking-widest text-marigold">Illustrative practice conversation</p>
        <p className="mt-6 text-sm text-sage-soft">Interviewer</p><p className="mt-1 font-display text-2xl">Why did you choose this university?</p>
        <p className="mt-6 text-sm text-sage-soft">Applicant</p><blockquote className="mt-1 border-l-2 border-marigold pl-4">“Because it has a good ranking and offers quality education.”</blockquote>
        <details className="campaign-reveal"><summary>Reveal the follow-up <ArrowDownRight size={18} aria-hidden="true"/></summary>
          <p className="mt-3 font-display text-xl">Which part of the programme fits the work you hope to do?</p>
          <details className="campaign-reveal"><summary>See the coaching <ArrowRight size={18} aria-hidden="true"/></summary>
          <p className="mt-3 leading-relaxed">A ranking could describe many universities. Choose one feature you genuinely researched and explain how it connects to your plans.</p></details>
        </details>
      </div>
    </Container>
  </section>;
}
