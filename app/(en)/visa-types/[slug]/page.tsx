import { FreePreviewDetails } from "@/components/marketing/FreePreviewDetails";
import { US_CATEGORIES } from "@/lib/config/handoff";
import { RELEASE, SHOW_PACKAGES, US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";
import { PreviewButton } from "@/components/marketing/PreviewButton";
import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/marketing/CTASection";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { getAllVisaTypeSlugs, getVisaTypeBySlug } from "@/lib/content/visa-types";
import { buildPageMetadata } from "@/lib/seo/metadata";

const practicePrompts = {
  F1: ["Why this programme?", "Which part of the course builds on something you’ve already studied or done?"],
  B1B2: ["What brings you to the United States?", "How do the dates, costs and places you plan to visit fit together?"],
  H1B: ["What will your role involve?", "Which task best explains how your background fits the position?"],
  H4: ["Who are you joining in the United States?", "How do your plans relate to your spouse’s or parent’s stay?"],
  J1: ["What will you do on your exchange?", "How does this programme connect to what you want to learn?"],
  FAMILY: ["Who filed the petition for you?", "How would you explain your relationship and the timeline in your own words?"],
} as const;

export function generateStaticParams() {
  return getAllVisaTypeSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const visaType = getVisaTypeBySlug((await params).slug);
  if (!visaType) return {};
  return buildPageMetadata({
    title: visaType.metaTitle,
    description: visaType.metaDescription,
    path: `/visa-types/${visaType.slug}`,
  });
}

export default async function VisaTypePage({ params }: { params: Promise<{ slug: string }> }) {
  const visaType = getVisaTypeBySlug((await params).slug);
  if (!visaType) notFound();
  const category = US_CATEGORIES[visaType.slug as keyof typeof US_CATEGORIES];
  const prompt = practicePrompts[category];
  return <>
    <Container className="pt-8"><Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "Visa types", path: "/visa-types" }, { name: visaType.code, path: `/visa-types/${visaType.slug}` }]} /></Container>
    <Container className="grid items-center gap-8 py-9 sm:py-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12"><div>
      <p className="section-eyebrow text-sm font-semibold text-primary">{visaType.code} · {visaType.name} · U.S. interview practice</p>
      <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{visaType.h1}</h1>

      {(RELEASE.handoffV2 || RELEASE.localReview) && <div className="mt-5 flex flex-wrap gap-3">
        <PreviewButton category={category} />
        <UsHandoffButton intent="documents" category={category} label="Check my documents" variant="secondary" />
        <UsHandoffButton intent="interview" category={category} label="Continue to interview plans" variant="secondary" />
      </div>}
      <Link href={SHOW_PACKAGES && category ? `/pricing?category=${category}` : "/pricing"} className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">{SHOW_PACKAGES ? "Compare U.S. plans" : "Six interviews for $44"} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>

    </div><aside className="campaign-exchange">
      <p className="text-xs font-semibold uppercase tracking-widest text-marigold">Illustrative practice · {visaType.code}</p>
      <p className="mt-5 font-display text-3xl">{prompt[0]}</p>
      <div className="mt-6 border-t border-white/30 pt-5"><p className="text-sm text-sage-soft">A follow-up to practise aloud</p><p className="mt-2 text-lg leading-relaxed">{prompt[1]}</p></div>
    </aside></Container>
    <section className="bg-surface-muted"><Container className="py-12">
      <h2 className="font-display text-2xl font-semibold">Who this is for</h2>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{visaType.intro}</p>
      <p className="mt-4 text-sm text-muted-foreground">U.S. applicants worldwide can practise in {US_INTERVIEW_LANGUAGES}. Confirm your visa category and actual nationality in the app. You can also read local preparation guides for <Link href="/visa-interview-practice/india" className="text-primary underline">India</Link> or <Link href="/visa-interview-practice/pakistan" className="text-primary underline">Pakistan</Link>, or explore <Link href="/visa-interview-practice" className="text-primary underline">all AI video interview practice</Link>.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">{visaType.whoItsFor.map((item) => <li key={item} className="flex items-start gap-3 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{item}</li>)}</ul>
    </Container></section>
    <Container className="py-12 sm:py-16">
      <SectionHeading eyebrow="Your preparation" title="Get comfortable talking about these topics." description="Your questions will depend on the application details you share. These are practice topics, not a prediction of what your officer will ask." />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">{visaType.topics.map((topic) => <div key={topic.title} className="rounded-2xl border border-border bg-surface p-5"><h3 className="font-semibold">{topic.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{topic.description}</p></div>)}</div>
      <h2 className="mt-12 font-display text-2xl font-semibold">Have these details ready</h2>
      <ul className="mt-5 grid list-disc gap-x-10 gap-y-3 ps-5 text-sm text-muted-foreground sm:grid-cols-2">{visaType.informationUsed.map((item) => <li key={item}>{item}</li>)}</ul>
      <div className="preparation-callout mt-10 rounded-2xl border border-border bg-sage-soft p-6">
        <h2 className="font-display text-2xl font-semibold">See the preparation in practice</h2>
        <p className="mt-3 text-sm leading-relaxed">An answer can sound reasonable and still leave a detail unexplained. Our <Link href="/#interview-example" className="text-primary underline">illustrative interview feedback</Link> connects an answer to a specific next practice step. A <Link href="/document-checks" className="text-primary underline">document check</Link> compares the information in your selected bundle instead.</p>
        <ul className="mt-4 space-y-2 text-sm">{visaType.guideLinks.map(link => <li key={link.href}><Link href={link.href} className="text-primary underline">{link.label}</Link></li>)}</ul>
      </div>
      <div className="mt-12"><FAQAccordion items={visaType.faqs} /></div>
    </Container>
    {(category === "F1" || category === "B1B2") && <Container><FreePreviewDetails category={category}/></Container>}
    <CTASection category={category} title={`Feel more prepared for your ${visaType.code} interview.`} description="Hear how your own answers stand up to a follow-up. Full interview plans include a detailed report to guide your next practice." />
  </>;
}
