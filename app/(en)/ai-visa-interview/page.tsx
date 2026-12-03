import { PreviewButton } from "@/components/marketing/PreviewButton";
import { SHOW_PREVIEW } from "@/lib/config/marketing-release";
import { FREE_PREVIEW_DESCRIPTION, FreePreviewDetails } from "@/components/marketing/FreePreviewDetails";
import { US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";
import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/marketing/CTASection";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { JsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/config/site";

const PATH = "/ai-visa-interview";

export const metadata = buildPageMetadata({
  title: "AI Visa Interview Practice for US Visas",
  description:
    "Practice your US visa interview with an AI interviewer on video. It asks about your application, follows up and scores your answers for clarity and consistency.",
  path: PATH,
});

const how = [
  ["It starts from your application", "The AI uses the details you add from your DS-160 and documents, so it asks about your school, your trip, your sponsor or your employer, not generic examples."],
  ["It follows up", "Like a real conversation, the next question depends on what you just said. Say your uncle is paying, and you may be asked what he does and how much he is contributing."],
  ["It listens to the whole answer", "You answer on camera, out loud. Practicing in speech is different from reading answers on a screen, and it is how the real interview works."],
  ["It scores the parts you can fix", "After each paid interview, a report highlights answers that were vague, incomplete or inconsistent with your documents, so you know what to work on next."],
];

const can = [
  "Give you realistic, application-based questions to practice as many times as your package allows",
  "Catch answers that don't match your DS-160 or documents",
  "Show where an answer was vague, too long or missed the question",
  "Let you practice in English, Urdu or Hindi for U.S. interviews",
];
const cannot = [
  "Predict or influence a consular officer's decision",
  "Tell you what to say: your answers must be your own true facts",
  "Replace your embassy's own instructions on appointments, fees or documents",
  "Give legal advice about a refusal or your immigration history",
];

const compare = [
  ["Question lists", "Free and quick to read", "No follow-ups, no feedback, easy to memorize answers that sound scripted"],
  ["Practice with family or a friend", "Free, in your own language, good for nerves", "They may not know which follow-ups to ask or notice a mismatch with your form"],
  ["Human coach or consultant", "Experienced coaches can be very helpful", "Price, quality and availability depend on the coach; check what a session includes"],
  ["AI video interview (VisaPrepper)", "Uses your own application, follows up, written report, practice any time", "It is practice software, not an officer; it can't judge everything a person would"],
];

const faq = [
  {
    question: "What is an AI visa interview?",
    answer:
      "It is a practice interview run by software instead of a person. VisaPrepper's AI interviewer asks questions based on your application, follows up on your answers on video and gives you a scored report. It is not part of the official visa process.",
  },
  {
    question: "Is there a free AI visa interview?",
    answer:
      SHOW_PREVIEW ? FREE_PREVIEW_DESCRIPTION : "Eligible users can start with a free U.S. Document Check and sample reports. Full AI video interviews are paid.",
  },
  {
    question: "How accurate is AI visa interview practice?",
    answer:
      "It is good at what practice needs: realistic questions about your own case, consistent follow-ups and a clear record of weak answers. It can't predict a decision, and real officers can ask anything relevant to your case.",
  },
  {
    question: "Does the AI know my embassy or consulate?",
    answer:
      "The interview is built around your visa route and application, not a particular embassy. Always follow your own embassy's instructions for appointments, documents and the interview day.",
  },
  {
    question: "Can AI practice help after a 214(b) refusal?",
    answer:
      "It can help you explain your true situation more clearly and spot answers that conflicted with your documents. It can't change the facts the officer considered. Read our 214(b) guide before reapplying.",
  },
  {
    question: "Is my data safe?",
    answer: "Your application details are used to run your practice. Our privacy policy explains what is stored, for how long and how to delete it.",
  },
];

export default function AiVisaInterviewPage() {
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_URL}${PATH}#service`,
      name: `${SITE_NAME} AI visa interview practice`,
      serviceType: "AI visa interview practice for US visas",
      url: `${SITE_URL}${PATH}`,
      description: "AI video interview practice for US visa applicants: application-based questions, follow-ups and a scored report on clarity and consistency.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Place", name: "Worldwide" },
    }} />
    <Container className="pt-8"><Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "AI visa interview", path: PATH }]} /></Container>

    <Container className="py-12 sm:py-16">
      <SectionHeading titleAs="h1" eyebrow="AI visa interview" title="AI visa interview practice for your US visa." description="An AI interviewer that asks about your own application, follows up like a real conversation and shows you which answers to fix." />
      <div className="mt-7 flex flex-wrap gap-4">{SHOW_PREVIEW ? <PreviewButton label="Try My Free Mock Interview" /> : <UsHandoffButton intent="documents" label="Check my documents free" size="lg" variant="accent" />}<Link href="/us-visa-mock-interview" className="self-center font-semibold text-primary underline underline-offset-4">What a mock interview covers</Link></div>
      {SHOW_PREVIEW && <p className="mt-3 text-sm text-muted-foreground">Two spoken questions and personalised feedback. No payment required.</p>}
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">Most applicants have read the common US visa interview questions. Far fewer have ever said their answers out loud to someone who asks a follow-up. VisaPrepper&apos;s AI visa interview gives you that practice on video, any time, built from the details in your DS-160: students, visitors, workers, exchange visitors and family applicants, from any country.</p>
      <p className="mt-4 max-w-3xl text-sm text-muted-foreground">Independent practice tool. Not affiliated with the U.S. government or any embassy. Practice can help you prepare; the consular officer makes the decision.</p>
      <FreePreviewDetails />
    </Container>

    <section className="bg-surface-muted"><Container className="py-12 sm:py-16">
      <SectionHeading eyebrow="How the AI interviewer works" title="Four things that make it practice for your case" />
      <div className="mt-8 grid gap-5 md:grid-cols-2">{how.map(([title, text]) => <article key={title} className="rounded-2xl border bg-surface p-6"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></article>)}</div>
    </Container></section>

    <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-2">
      <div><h2 className="font-display text-3xl font-semibold">What AI practice can do</h2><ul className="mt-6 space-y-3">{can.map(c => <li key={c} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span className="leading-relaxed">{c}</span></li>)}</ul></div>
      <div><h2 className="font-display text-3xl font-semibold">What it can&apos;t do</h2><ul className="mt-6 space-y-3">{cannot.map(c => <li key={c} className="flex gap-3"><X className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" /><span className="leading-relaxed">{c}</span></li>)}</ul></div>
    </Container>

    <section className="bg-sage-soft"><Container className="py-12 sm:py-16">
      <h2 className="font-display text-3xl font-semibold">AI visa interview vs other ways to practice</h2>
      <div className="mt-8 overflow-x-auto rounded-2xl border bg-surface"><table className="w-full min-w-[640px] text-left text-sm">
        <thead><tr className="border-b"><th className="p-4 font-semibold">Method</th><th className="p-4 font-semibold">Good for</th><th className="p-4 font-semibold">Limits</th></tr></thead>
        <tbody>{compare.map(([m, g, l]) => <tr key={m} className="border-b last:border-0"><th scope="row" className="p-4 font-semibold">{m}</th><td className="p-4 leading-relaxed">{g}</td><td className="p-4 leading-relaxed text-muted-foreground">{l}</td></tr>)}</tbody>
      </table></div>
      <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">Many applicants combine them: read the <Link href="/blog/us-visa-interview-questions" className="text-primary underline">common questions</Link>, rehearse with family in the language they think in, then run a few AI interviews to test the answers under follow-up. Comparing apps? See our <Link href="/blog/best-ai-visa-interview-tools" className="text-primary underline">AI visa interview tools comparison</Link>.</p>
    </Container></section>

    <Container className="py-12 sm:py-16">
      <h2 className="font-display text-3xl font-semibold">Languages, visa types and price</h2>
      <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">U.S. interview practice is available in {US_INTERVIEW_LANGUAGES} (<Link href="/languages" className="text-primary underline">see languages</Link>). Supported U.S. routes include <Link href="/visa-types/f1" className="text-primary underline">F-1 student</Link>, <Link href="/visa-types/b1-b2" className="text-primary underline">B1/B2 visitor</Link>, <Link href="/visa-types/h1b" className="text-primary underline">H-1B</Link>, <Link href="/visa-types/h4" className="text-primary underline">H-4</Link>, <Link href="/visa-types/j1" className="text-primary underline">J-1</Link> and supported family routes. Your first document check is free; the one-time <Link href="/pricing" className="text-primary underline">$44 package</Link> includes six AI video interviews and ten document checks, valid for 90 days. New to preparing? Follow our <Link href="/blog/how-to-practice-for-us-visa-interview" className="text-primary underline">practice routine</Link> and the <Link href="/blog/us-visa-interview-preparation-checklist" className="text-primary underline">preparation checklist</Link>.</p>
      <div className="mt-8 max-w-3xl"><FAQAccordion items={faq} /></div>
      <p className="mt-6 max-w-3xl text-sm text-muted-foreground">Read the <Link href="/privacy" className="underline">privacy policy</Link> and the <Link href="/blog/214b-visa-refusal-guide" className="underline">214(b) refusal guide</Link>.</p>
    </Container>

    <CTASection title="Try your answers before the real interview." description="Start with a free document check. Add AI video interviews when you are ready to practice your own case." />
  </>;
}
