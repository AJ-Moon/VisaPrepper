import { APPLICANT_SCOPE, INTERVIEW_LANGUAGE_SCOPE } from "@/lib/config/product-scope";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/marketing/CTASection";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd, JsonLd } from "@/lib/seo/json-ld";

const PAGE = {
  title: "About the AI Visa Interview Practice App",
  description: "Learn about VisaPrepper: AI video visa interview practice, document checking and free preparation guides, with clear current application availability.",
  path: "/about",
};
export const metadata: Metadata = buildPageMetadata(PAGE);
export default function AboutPage() {
  return <>
    <JsonLd data={buildWebPageJsonLd({ type: "AboutPage", path: PAGE.path, name: PAGE.title, description: PAGE.description })} />
    <Container className="pt-8"><Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} /></Container>
    <Container className="py-12 sm:py-16">
      <SectionHeading titleAs="h1" eyebrow="About VisaPrepper" title="Prepare to explain the plans that matter to you." description="A place to study. A new job. Time with family. Behind every visa application is something that matters." />
      <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>VisaPrepper, also written Visa Prepper, is an AI visa interview preparation app. Practice a full video interview based on your own application, check your forms for missing or conflicting details, and receive a report with personalised tips. You can find the official website at <Link href="/" className="text-primary underline">visaprepper.com</Link> and use the web app at <a href="https://app.visaprepper.com" rel="nofollow" className="text-primary underline">app.visaprepper.com</a>.</p>
        <p>{APPLICANT_SCOPE} {INTERVIEW_LANGUAGE_SCOPE}</p>
        <p>Our job is to help you explain your real circumstances clearly. We do not promise visa approval or ask you to memorize made-up answers. Visa Prepper is independent of every embassy and government agency.</p>
        <p>Start with one free document check or choose a paid package of six complete AI video interviews. See <Link href="/pricing" className="text-primary underline">current pricing</Link>, read the <Link href="/visa-interview-practice" className="text-primary underline">practice guide</Link>, or choose preparation for <Link href="/visa-interview-practice/india" className="text-primary underline">India</Link> or <Link href="/visa-interview-practice/pakistan" className="text-primary underline">Pakistan</Link>. Our social profiles use @visaprepper.</p>
      </div>
      <div className="mt-12 max-w-2xl">
        <h2 className="font-display text-2xl font-semibold text-foreground">How we write our guides</h2>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-relaxed text-muted-foreground">
          <li>When a guide states a rule, a fee or a form requirement, it links to the official source, such as travel.state.gov, the Code of Federal Regulations, GOV.UK or the European Commission.</li>
          <li>Every guide shows the date it was published and the date it was last updated.</li>
          <li>We do not promise approval, and we do not give you answers to memorize. The guides help you explain your own facts.</li>
          <li>Rules change. Always confirm the current requirement with the embassy or consulate handling your case.</li>
          <li>If you find something out of date, <Link href="/contact" className="text-primary underline">tell us</Link> and we will check it against the official source.</li>
        </ul>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">Start with the <Link href="/blog" className="text-primary underline">preparation guides</Link>, try a <Link href="/us-visa-mock-interview" className="text-primary underline">US visa mock interview</Link>, or run a <Link href="/ds-160-check" className="text-primary underline">DS-160 check</Link> before your interview.</p>
      </div>
    </Container>
    <CTASection title="Give yourself time to prepare." description="Your first document check and preparation tips are free." />
  </>;
}
