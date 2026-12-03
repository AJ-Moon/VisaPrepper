import { PracticeExchange } from "./PracticeExchange";
import { Container } from "@/components/layout/Container";
import { PreviewButton } from "./PreviewButton";

export function FollowUpStory() {
  return <section id="unexpected-follow-up" className="scroll-mt-24 border-y bg-sage-soft">
    <Container className="grid items-start gap-9 py-14 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div><p className="section-eyebrow text-sm font-semibold text-primary">Inside an F-1 interview</p>
      <h2 className="campaign-heading mt-4">You prepared for the first question. Did you prepare for the second?</h2>
      <div className="mt-6"><PreviewButton label="Try Your Own Interview Free" category="F1"/></div></div>
      <PracticeExchange />
    </Container>
  </section>;
}
