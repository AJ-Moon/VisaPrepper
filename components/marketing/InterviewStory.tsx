import { ArrowDownRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { PreviewButton } from "./PreviewButton";

export function FollowUpStory() {
  return <section id="unexpected-follow-up" className="scroll-mt-24 border-y bg-sage-soft">
    <Container className="grid items-start gap-9 py-14 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div><p className="section-eyebrow text-sm font-semibold text-primary">Inside an F-1 interview</p>
      <h2 className="campaign-heading mt-4">You prepared for the first question. Did you prepare for the second?</h2>
      <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground">Try the exchange. Would you be ready?</p>
      <div className="mt-6"><PreviewButton label="Try Your Own Interview Free" category="F1"/></div></div>
      <div className="campaign-exchange">
        <p className="text-xs font-bold uppercase tracking-widest text-marigold">Illustrative practice conversation</p>
        <p className="mt-6 text-sm text-sage-soft">Interviewer</p><p className="mt-1 font-display text-2xl">Why did you choose this university?</p>
        <p className="mt-6 text-sm text-sage-soft">Applicant</p><blockquote className="mt-1 border-l-2 border-marigold pl-4">“Because it has a good ranking and offers quality education.”</blockquote>
        <details className="campaign-reveal"><summary>Reveal the follow-up <ArrowDownRight size={18} aria-hidden="true"/></summary>
          <p className="mt-3 font-display text-xl">Which part of the programme <em className="text-marigold">fits your career plans?</em></p>
          <details className="campaign-reveal"><summary>See the coaching <ArrowRight size={18} aria-hidden="true"/></summary>
          <p className="mt-3 leading-relaxed">Name one course feature you researched. Explain why it matters to your plans.</p></details>
        </details>
      </div>
    </Container>
  </section>;
}
