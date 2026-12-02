import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import Link from "next/link";
import { ArrowRight, AudioLines, Files, Play, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { CtaButton } from "@/components/layout/CtaButton";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Pricing } from "@/components/marketing/Pricing";
import { Testimonials } from "@/components/marketing/Testimonials";
import { SurveyResult } from "@/components/marketing/SurveyResult";
import { DestinationExplorer } from "@/components/marketing/DestinationExplorer";
import { LanguageWelcome } from "@/components/marketing/LanguageWelcome";
import { MobileApps } from "@/components/marketing/MobileApps";
import { ProductDemoVideo } from "@/components/marketing/ProductDemoVideo";
import InterviewSamples from "@/components/marketing/InterviewSamples";
import DocumentSamples from "@/components/marketing/DocumentSamples";
import { DestinationPaths } from "@/components/marketing/DestinationPaths";
import { DestinationPricing } from "@/components/marketing/DestinationPricing";
import { PreviewButton } from "@/components/marketing/PreviewButton";
import { getMarketingCatalog } from "@/lib/config/commercial-readiness";
import { SHOW_PACKAGES, SHOW_INTERNATIONAL, SHOW_PREVIEW } from "@/lib/config/marketing-release";
import { HeroFixVisual } from "@/components/marketing/HeroFixVisual";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { getHomepageFaq } from "@/lib/content/faq";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLd, buildSoftwareApplicationJsonLd, buildPricingCatalog, buildWebsiteJsonLd } from "@/lib/seo/json-ld";
const title = "US Visa Interview Practice & AI Mock Interview | VisaPrepper";
export const metadata = {...buildPageMetadata({title,description:"VisaPrepper (Visa Prepper): practice your US visa interview with an AI video mock interview built on your DS-160. Start with free U.S. preparation and compare full interview plans.",path:"/"}),title:{absolute:title}};
const capabilities = [
  { title: "Rehearse a complete AI video interview", icon: AudioLines, description: "Practice with your camera and microphone. Questions reflect your application, and the interviewer follows up on what you say." },
  { title: "Document review and a clear checklist", icon: Files, description: "Prepare the records your route needs and find missing, unclear or conflicting details before interview day." },
  { title: "Use personalised feedback to improve", icon: Sparkles, description: "Read your detailed evaluation of answer clarity and consistency. Use the coaching to prepare a more specific next answer." },
];

const steps = [
  ["Choose your route", "Confirm the application details you want to practice with."],
  ["Answer out loud", "Build familiarity with spoken questions and realistic follow-ups."],
  ["Put the report to work", "Pick one detail to clarify before your next practice interview."],
];

export default function Home() {
 const readiness = getMarketingCatalog();
 return <>
  <JsonLd data={buildSoftwareApplicationJsonLd(buildPricingCatalog(readiness))}/><JsonLd data={buildWebsiteJsonLd()}/>
  <section className="hero-grid relative overflow-hidden border-b bg-background" aria-labelledby="hero-title">
   <Container className="relative grid items-center gap-8 py-12 sm:gap-12 sm:py-20 lg:min-h-[680px] lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-16">
    <div className="min-w-0">
     <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary"><span className="h-0.5 w-9 shrink-0 bg-marigold" aria-hidden="true"/>U.S. visa preparation · Worldwide</p>
     <h1 id="hero-title" className="mt-6 max-w-2xl font-sans text-4xl font-semibold leading-[1.06] tracking-[-0.04em] text-primary sm:text-5xl lg:text-6xl">
      Practise your US visa interview <span className="mt-2 block">with <span className="marigold-highlight">realistic AI.</span></span>
     </h1>
     <p className="mt-5 max-w-[43ch] text-base leading-relaxed text-muted-foreground sm:text-lg">Rehearse a complete video interview around your application. Answer adaptive follow-ups and get a detailed evaluation with personalised coaching.</p>
     <div data-help-clearance className="mt-6 grid gap-2.5 min-[440px]:flex min-[440px]:flex-wrap">
      {SHOW_PREVIEW ? <><PreviewButton /><LinkButton href="/pricing" variant="secondary" size="lg">View preparation plans</LinkButton></> : <>
       <UsHandoffButton intent="documents" variant="accent" label="Check my documents free" size="lg" />
       <CtaButton label="Explore interview practice" size="lg" className="border bg-surface text-primary hover:bg-sage-soft"/>
      </>}
     </div>
    </div>
    <div className="min-w-0"><HeroFixVisual /></div>
   </Container>
  </section>
  {SHOW_INTERNATIONAL && <DestinationPaths />}
  <section className="home-forest border-b text-primary-foreground" aria-label="Visa Prepper AI video interview demonstration">
   <Container className="py-12 text-center sm:py-16">
    <p className="inline-flex items-center gap-2 text-sm font-semibold text-marigold"><Play className="size-4" aria-hidden="true" /> Full interview demonstration</p>
    <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">See how a practice interview feels.</h2>
    <p className="mx-auto mt-4 max-w-lg leading-relaxed text-primary-foreground/90">Watch the AI interviewer ask a question, listen and follow up. See how the full report turns an answer into a practical next step.</p>
    <div id="full-interview-video" className="mx-auto mt-7 w-full max-w-[1100px]"><ProductDemoVideo /></div>
    <div data-help-clearance className="mt-6 flex flex-wrap items-center justify-center gap-4">
     {SHOW_PREVIEW && <PreviewButton />}
     <Link href="/#interview-example" className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">See the feedback example <ArrowRight className="size-4" aria-hidden="true" /></Link>
    </div>
   </Container>
  </section>
  <section id="features" className="scroll-mt-24 bg-surface">
   <Container className="grid gap-8 py-12 sm:py-18 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
    <div>
     <SectionHeading eyebrow="Built around your application" title="The questions fit your case. The feedback gives you a next step." description="Put your documents and spoken answers together in one preparation workflow."/>
     <Link href="/visa-interview-practice" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">Explore US visa interview practice <ArrowRight className="size-4" aria-hidden="true" /></Link>
    </div>
    <ul className="divide-y border-y">
     {capabilities.map(({ title, icon: Icon, description }) => <li className="home-enter flex gap-4 py-5 sm:py-6" key={title}>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-marigold-soft text-primary"><Icon className="size-5" aria-hidden="true" /></span>
      <div className="min-w-0"><h3 className="font-semibold text-primary sm:text-lg">{title}</h3><p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p></div>
     </li>)}
    </ul>
   </Container>
  </section>
  <DocumentSamples showcase />
  <InterviewSamples />
  <section id="how-it-helps" className="scroll-mt-24 border-y bg-sage-soft">
   <Container className="py-12 sm:py-18">
    <SectionHeading eyebrow="How it works" title="Practice. Get specific feedback. Try again."/>
    <ol className="mt-7 grid gap-6 md:grid-cols-3 md:gap-8">
     {steps.map(([title, description], index) => <li key={title} className="home-enter border-t border-primary/25 pt-4">
      <span className="grid size-9 place-items-center rounded-full bg-marigold font-semibold text-primary-hover" aria-hidden="true">{index + 1}</span>
      <h3 className="mt-4 font-display text-xl font-semibold text-primary">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
     </li>)}
    </ol>
    <Link href="/how-it-works" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">See how preparation works <ArrowRight className="size-4" aria-hidden="true" /></Link>
   </Container>
  </section>
  <section id="destinations" data-help-clearance className="scroll-mt-24 bg-surface-muted">
   <Container className="py-12 sm:py-16">
    <SectionHeading eyebrow="Visa routes" title="Prepare for the plans that matter to you."/>
    <div className="mt-7"><DestinationExplorer routes={readiness.routes}/></div>
    <Link href="/visa-types" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">See visa types <ArrowRight className="size-4" aria-hidden="true"/></Link>
   </Container>
  </section>
  <Testimonials/><SurveyResult/>
  <section id="pricing" className="scroll-mt-24 border-y bg-surface">
   <Container className="py-12 sm:py-18">
    <SectionHeading eyebrow="One-time plans" title="Choose the preparation you need." description={SHOW_INTERNATIONAL ? "Compare U.S. interview and Document Check plans or a multi-document Application Review for a supported UK or European route." : "Start with a free Document Check or choose a complete interview package when you’re ready."}/>
    <div className="mt-8">{SHOW_PACKAGES || SHOW_INTERNATIONAL ? <DestinationPricing international={SHOW_INTERNATIONAL}/> : <Pricing showDetails={false}/>}</div>
   </Container>
  </section>
  <section id="languages"><Container className="py-14"><SectionHeading eyebrow="U.S. interview practice" title="Choose your interview language." description="Eligible applicants worldwide can prepare for a supported U.S. visa interview in their preferred practice language."/><div className="mt-8"><LanguageWelcome/></div></Container></section>
  <MobileApps/>
  <section><Container className="py-14"><SectionHeading eyebrow="Free guides" title="Start with the question worrying you."/><div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{[
   ["/us-visa-mock-interview","US visa mock interview: how it works"],
   ["/ai-visa-interview","AI visa interview practice explained"],
   ["/blog/how-to-practice-for-us-visa-interview","How to practice for your US visa interview"],
   ["/blog/us-visa-interview-preparation-checklist","US visa interview preparation checklist"],
   ["/blog/f1-visa-mock-interview-online-7-day-plan","F-1: a 7-day practice plan"],
   ["/blog/b1-b2-visa-mock-interview-scenarios","B1/B2: practice realistic follow-ups"],
   ["/blog/us-visa-interview-preparation-any-country","What changes by embassy?"],
   ["/blog/us-visa-interview-questions","Common US visa interview questions"],
   ["/blog/b1-b2-visa-interview-questions","B1/B2 visa interview questions"],
   ["/blog/214b-visa-refusal-guide","Refused under 214(b)? What it means"],
   ["/blog/j1-visa-interview-questions","J-1 interview questions by program"],
   ["/blog/us-visa-interview-documents-checklist","US visa interview documents checklist"]
  ].map(([slug,label])=><Link href={slug} key={slug} className="rounded-2xl border bg-surface p-6 font-semibold hover:border-primary">{label} →</Link>)}</div><Link href="/blog" className="mt-6 inline-block underline">Explore all free visa preparation guides</Link></Container></section>
  <section className="bg-sage-soft"><Container className="py-14"><h2 className="max-w-3xl font-display text-3xl font-semibold">Help your applicants prepare. Earn when they join Visa Prepper.</h2><p className="mt-4 max-w-2xl text-lg">Do you help visa applicants or create visa content? Apply to become a partner. Earn commission on eligible paid referrals.</p><div className="mt-6"><LinkButton href="/partners/apply">Apply to Become a Partner</LinkButton></div></Container></section>
  <section id="faq" data-help-clearance className="scroll-mt-24"><Container className="grid gap-8 py-16 lg:grid-cols-[1fr_1.5fr]"><SectionHeading eyebrow="Before you begin" title="A few things to know."/><FAQAccordion items={getHomepageFaq(readiness)}/></Container></section>
  <section className="home-forest text-primary-foreground"><Container className="py-16 text-center sm:py-24"><h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold sm:text-4xl">Take one free step toward feeling prepared.</h2><p className="mx-auto mt-5 max-w-2xl text-lg">Check your documents today. Choose interview practice when you are ready. You do not need perfect answers to begin.</p><div data-help-clearance className="mt-7 flex flex-wrap justify-center gap-3">{SHOW_PREVIEW ? <PreviewButton /> : <UsHandoffButton intent="documents" label="Check my documents free" size="lg" variant="accent" />}<LinkButton href="/#sample-report" variant="outline" size="lg" className="border-primary-foreground/40 text-primary-foreground hover:bg-white/10">Explore sample document report</LinkButton></div><p className="mt-5 text-sm">One free document check for eligible users, including international applicants on supported U.S. routes. The visa authority makes the final decision.</p></Container></section>
 </>;
}
