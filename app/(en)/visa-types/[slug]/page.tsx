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
  return <>
    <Container className="pt-8"><Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "Visa types", path: "/visa-types" }, { name: visaType.code, path: `/visa-types/${visaType.slug}` }]} /></Container>
    <Container className="py-12 sm:py-16">
      <p className="section-eyebrow text-sm font-semibold text-primary">U.S. applicants worldwide · {US_INTERVIEW_LANGUAGES}</p>
      <h1 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{visaType.h1}</h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{visaType.intro}</p>
      {(RELEASE.handoffV2 || RELEASE.localReview) && <div className="mt-5 flex flex-wrap gap-3">
        <PreviewButton category={category} />
        <UsHandoffButton intent="documents" category={category} label="Check my documents" variant="secondary" />
        <UsHandoffButton intent="interview" category={category} label="Continue to interview plans" variant="secondary" />
      </div>}
      <Link href={SHOW_PACKAGES && category ? `/pricing?category=${category}` : "/pricing"} className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">{SHOW_PACKAGES ? "Compare U.S. plans" : "Six interviews for $44"} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      <p className="mt-4 text-sm text-muted-foreground">Confirm your U.S. visa category and use your actual nationality in the app. You can also read local preparation guides for <Link href="/visa-interview-practice/india" className="text-primary underline">India</Link> or <Link href="/visa-interview-practice/pakistan" className="text-primary underline">Pakistan</Link>, or explore <Link href="/visa-interview-practice" className="text-primary underline">all AI video interview practice</Link>.</p>
    </Container>
    <section className="bg-surface-muted"><Container className="py-12">
      <h2 className="font-display text-2xl font-semibold">Who this is for</h2>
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
    <CTASection category={category} title={`Feel more prepared for your ${visaType.code} interview.`} description="Start with one free document check. Paid interviews include personal feedback and tips based on your answers." />
  </>;
}
