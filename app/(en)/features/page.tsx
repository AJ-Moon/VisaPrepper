import type { Metadata } from "next";
import Link from "next/link";
import { AudioLines, ClipboardList, Files, Lightbulb, ListChecks } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/marketing/CTASection";
import { FeedbackExampleCard } from "@/components/marketing/FeedbackExampleCard";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Visa Interview Practice & Document Checks",
  description: "Compare application details and documents, practice an AI video interview, and get specific feedback on unclear answers and consistency.",
  path: "/features",
});
export default function FeaturesPage() {
  return <>
    <Container className="pt-8"><Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "What you get", path: "/features" }]} /></Container>
    <section className="brand-hero mt-5 border-y"><Container className="grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      <SectionHeading titleAs="h1" eyebrow="What you get" title="Everything you need to prepare for the real interview." description="From checking your forms to facing the AI interviewer on camera, every step shows you what to improve." />
      <div className="divide-y rounded-3xl border bg-surface px-5 shadow-xl shadow-primary/5 sm:px-7">{([
        [ClipboardList, "Personalised document checklist", "See the documents you should prepare for your visa route and personal situation."],
        [Files, "Document review", "Compare selected evidence and saved answers. Review missing, unclear or conflicting information with a practical next step."],
        [AudioLines, "Complete AI video interview", "A full video interview typically lasts 10–15 minutes. Your application shapes the questions, and your answers guide the follow-ups."],
        [Lightbulb, "Personalised practice tips", "Get simple advice based on the answers, pauses and weak areas found during your interview."],
        [ListChecks, "Results and scores", "Find unclear explanations, missing details and inconsistencies so you know what to check or practice next."],
      ] as const).map(([Icon, title, text]) => (
        <article key={title} className="flex items-start gap-4 py-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-marigold-soft text-primary"><Icon className="size-5" aria-hidden="true" /></span>
          <div><h2 className="font-semibold text-primary">{title}</h2><p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p></div>
        </article>
      ))}</div>
      <p className="text-sm leading-relaxed lg:col-span-2 text-muted-foreground">Explore <Link href="/document-checks" className="text-primary underline">document-check scope and examples</Link>, <Link href="/#interview-example" className="text-primary underline">illustrative interview feedback</Link>, and the <Link href="/languages" className="text-primary underline">languages available for each practice route</Link>.</p>
    </Container></section>
    <section className="bg-surface-muted"><Container className="grid items-center gap-8 py-12 md:grid-cols-2"><SectionHeading eyebrow="Your next step" title="A low practice score gives you a place to start." description="Your report shows which answers need more explanation and where detail or consistency needs work. Use the tips, check your own facts and try again with your remaining interviews." /><div className="flex justify-center"><FeedbackExampleCard /></div></Container></section>
    <CTASection title="See what needs work before you commit to more." description="Start with a free Document Check if eligible. Compare preparation plans when you’re ready for full interviews and detailed feedback." />
  </>;
}
