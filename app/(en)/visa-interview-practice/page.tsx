import { FreePreviewDetails } from "@/components/marketing/FreePreviewDetails";
import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import { HeroFixVisual } from "@/components/marketing/HeroFixVisual";
import { PreviewButton } from "@/components/marketing/PreviewButton";
import { SHOW_PREVIEW, US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";
import Link from "next/link";
import { Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/marketing/CTASection";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { JsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/config/site";
import { PRACTICE_LANGUAGE_ALTERNATES, PRACTICE_MARKETS } from "@/lib/content/practice-markets";

const pageMetadata = buildPageMetadata({
  title: "US Visa Interview Practice Online (AI Video)",
  description: "US visa interview practice online: answer on video, built on your own application, with follow-ups and feedback. Start with free preparation and compare full interview plans.",
  path: "/visa-interview-practice",
});
export const metadata = {
  ...pageMetadata,
  alternates: { ...pageMetadata.alternates, languages: PRACTICE_LANGUAGE_ALTERNATES },
};

const topics = [
  ["Nervous or going blank?", "Practice answering on camera, review where you struggled and prepare a clearer explanation for your next attempt.", "/blog/visa-interview-nervous-forget-answer"],
  ["Answers do not match your form?", "Check missing or conflicting details before practicing. For U.S. routes, compare your answers with your own DS-160 information.", "/blog/ds-160-interview-consistency"],
  ["Unsure how to explain your funding?", "Work on explaining your real sponsor, study costs or travel budget in simple words. Keep every amount consistent with your documents.", "/blog/f1-visa-interview-who-will-pay"],
];

export default function VisaInterviewPracticePage() {
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_URL}/visa-interview-practice#service`,
      name: `${SITE_NAME} AI video visa interview practice`,
      serviceType: "Online visa interview preparation",
      url: `${SITE_URL}/visa-interview-practice`,
      description: `Application-based AI video interview practice for U.S. visa applicants worldwide. U.S. interviews support ${US_INTERVIEW_LANGUAGES}.`,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Place", name: "Worldwide for supported U.S. visa routes" },
    }} />
    <Container className="pt-8"><Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "Visa interview practice", path: "/visa-interview-practice" }]} /></Container>
    <section className="brand-hero mt-5 border-y"><Container className="grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.88fr)] lg:gap-12"><div className="min-w-0">
      <SectionHeading titleAs="h1" eyebrow="U.S. visa interview practice" title="Your real visa interview shouldn’t be your first real practice." description="A real interview is about your plans. Practice explaining them on camera, answer follow-up questions and leave knowing what to work on." />

      <div className="mt-7 flex flex-wrap gap-4">{SHOW_PREVIEW ? <PreviewButton /> : <UsHandoffButton intent="documents" label="Check my documents free" size="lg" variant="accent" />}<Link href="/pricing" className="self-center font-semibold text-primary underline underline-offset-4">See the interview package</Link></div>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">If you are looking for an online <Link href="/us-visa-mock-interview" className="text-primary underline">US visa mock interview</Link> or an <Link href="/ai-visa-interview" className="text-primary underline">AI visa interview</Link> to practice with, VisaPrepper offers a complete video conversation using your camera and microphone. Your own form and personal details guide the questions. You get feedback on your answer clarity and consistency after each paid interview. New to preparing? Start with <Link href="/blog/how-to-practice-for-us-visa-interview" className="text-primary underline">how to practice for a US visa interview</Link>.</p>
      <p className="mt-4 max-w-3xl text-sm text-muted-foreground">One free document check for eligible users. Complete AI video interviews are included in the paid plans. Supported U.S. routes welcome applicants worldwide. Use your actual nationality and visa route when you set up your application.</p>
    </div><div className="hidden min-w-0 lg:block"><HeroFixVisual /></div></Container></section>

    <section className="bg-surface-muted"><Container className="py-12 sm:py-16">
      <SectionHeading eyebrow="Work on the difficult parts" title="Find the problem before interview day." />
      <div className="mt-8 grid gap-5 md:grid-cols-3">{topics.map(([title, text, href]) => <article key={title} className="rounded-2xl border bg-surface p-6"><Check className="h-5 w-5 text-primary" aria-hidden="true" /><h2 className="mt-4 text-xl font-semibold">{title}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p><Link href={href} className="mt-5 inline-block font-semibold text-primary underline underline-offset-4">Read the preparation guide</Link></article>)}</div>
      <FreePreviewDetails />
    </Container></section>

    <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-2">
      <div><h2 className="font-display text-3xl font-semibold">More than a list of visa interview questions</h2><p className="mt-5 leading-relaxed text-muted-foreground">A question list helps you understand the topics. AI video practice lets you try your actual answers out loud, respond to follow-ups and notice details that are unclear. Start with your document checklist and document review, then use your interview report to prepare for the next attempt.</p><p className="mt-4 leading-relaxed text-muted-foreground">The one-time $44 package includes six complete AI video interviews, ten document checks and 90 days to use them. Free access includes one document check, a personalised checklist, guides and a sample report. A document check can flag missing or inconsistent details; it does not certify a document or submit a visa application.</p><Link href="/how-it-works" className="mt-5 inline-block font-semibold text-primary underline underline-offset-4">See how a practice interview works</Link></div>
      <div><h2 className="font-display text-3xl font-semibold">Choose the preparation that fits your case</h2><p className="mt-5 leading-relaxed text-muted-foreground">Practice for student, visitor, work, exchange and supported family routes to the United States. Document checking is available for all supported routes. Follow the visa authority&apos;s instructions for the real process.</p><p className="mt-4 leading-relaxed text-muted-foreground">U.S. interview practice supports {US_INTERVIEW_LANGUAGES}. Interviews for other currently supported destinations are in English. VisaPrepper supports U.S. visa applicants worldwide, with AI interview practice and document checking for supported U.S. visa routes. International applicants can choose “Another country”, then select their actual nationality in the app. UK and European routes retain their applicant-country eligibility rules; check the supported route for your country in the app.</p><Link href="/visa-types" className="mt-5 inline-block font-semibold text-primary underline underline-offset-4">Explore supported visa routes</Link></div>
    </Container>

    <section className="bg-sage-soft"><Container className="py-12 sm:py-16">
      <SectionHeading eyebrow="India and Pakistan" title="Prepare around your own circumstances." />
      <div className="mt-7 grid gap-5 md:grid-cols-2">{PRACTICE_MARKETS.map(market => <Link key={market.slug} href={`/visa-interview-practice/${market.slug}`} className="rounded-2xl border bg-surface p-6 hover:border-primary"><h2 className="text-2xl font-semibold">Visa interview practice in {market.name}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{market.description}</p><span className="mt-5 block font-semibold text-primary">Explore preparation for {market.name} →</span></Link>)}</div>
    </Container></section>

    <Container className="py-12 sm:py-16"><h2 className="font-display text-3xl font-semibold">Choosing a visa interview app</h2><p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">Compare whether a tool uses text, voice or full video, whether it knows your application details, what the feedback covers, and what the free offer includes. Our <Link href="/blog/best-ai-visa-interview-tools" className="text-primary underline">AI visa interview tools comparison</Link> reviews VisaPrepper, Permito, VisaInterview.ai, VisaMind, VisaIsle and Visaz using public product information.</p><p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">Build a routine with the <Link href="/blog/f1-visa-mock-interview-online-7-day-plan" className="text-primary underline">seven-day F-1 practice plan</Link>, try <Link href="/blog/b1-b2-visa-mock-interview-scenarios" className="text-primary underline">B1/B2 spoken scenarios</Link>, or check <Link href="/blog/us-visa-interview-preparation-any-country" className="text-primary underline">what changes by embassy</Link>.</p><div className="mt-8 max-w-3xl"><FAQAccordion items={[
      { question: "Is this a free AI visa mock interview?", answer: SHOW_PREVIEW ? "Try the AI interviewer with one free preview for eligible U.S. accounts. A separate free U.S. Document Check is also available. Complete interviews and detailed reports are paid." : "The first document check is free. Complete AI video interviews are part of the $44 package, which includes six interviews total. You can read guides and view a sample report before buying." },
      { question: "Can I practice an F1 or B1/B2 interview?", answer: "Yes. U.S. student and visitor visa practice uses the application details you provide. Other supported routes include work, dependent, exchange and family interviews. Follow your own official appointment instructions." },
      { question: "Does VisaPrepper guarantee approval?", answer: "No. Practice helps you explain your own facts more clearly. Your practice score is feedback, and the visa authority makes the visa decision." },
    ]} /></div></Container>
    <CTASection title="Your first step can be small." description="Check your documents once for free. Choose video practice when you are ready to work on your own answers." />
  </>;
}
