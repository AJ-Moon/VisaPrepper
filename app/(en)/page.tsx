import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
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
import { CampaignFilm } from "@/components/marketing/CampaignFilm";
import { FollowUpStory } from "@/components/marketing/InterviewStory";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { getHomepageFaq } from "@/lib/content/faq";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLd, buildSoftwareApplicationJsonLd, buildPricingCatalog, buildWebsiteJsonLd } from "@/lib/seo/json-ld";
const title = "US Visa Interview Practice & AI Mock Interview | VisaPrepper";
export const metadata = {...buildPageMetadata({title,description:"VisaPrepper (Visa Prepper): practice your US visa interview with an AI video mock interview built on your DS-160. Start with free U.S. preparation and compare full interview plans.",path:"/"}),title:{absolute:title}};
const steps = [
  "Confirm your application",
  "Answer out loud",
  "Use your feedback",
];

export default function Home() {
 const readiness = getMarketingCatalog();
 return <>
  <JsonLd data={buildSoftwareApplicationJsonLd(buildPricingCatalog(readiness))}/><JsonLd data={buildWebsiteJsonLd()}/>
  <section className="campaign-hero relative overflow-hidden border-b bg-background" aria-labelledby="hero-title">
   <Container className="campaign-hero-inner">
    <div className="min-w-0">
     <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary"><span className="h-0.5 w-9 shrink-0 bg-marigold" aria-hidden="true"/>U.S. visa interview preparation · Worldwide</p>
     <h1 id="hero-title" className="campaign-title">
      <span>Months of preparation.</span>{" "}<span>Thousands spent.</span>{" "}<span>Minutes to make your case.</span>
     </h1>
     <p className="mt-4 max-w-[36ch] text-lg leading-snug text-primary sm:text-xl">Practise your own visa interview. Get feedback before interview day.</p>
     <div data-help-clearance className="mt-6 grid gap-2.5 min-[440px]:flex min-[440px]:flex-wrap">
      {SHOW_PREVIEW ? <><PreviewButton label="Try My Free Mock Interview" /><a href="#full-interview-video" className="hidden min-h-11 items-center font-semibold text-primary underline underline-offset-4 sm:inline-flex">See How It Works</a></> : <>
       <UsHandoffButton intent="documents" variant="accent" label="Check my documents free" size="lg" />
       <CtaButton label="Explore interview practice" size="lg" className="border bg-surface text-primary hover:bg-sage-soft"/>
      </>}
     </div>
     {SHOW_PREVIEW && <p className="mt-3 text-sm text-muted-foreground">Two questions. Personalised feedback. No payment required.</p>}
    </div>
    <CampaignFilm />
   </Container>
  </section>
  <section id="features" className="campaign-manifesto"><Container><h2>You’ve come too far <em>to walk in unprepared.</em></h2></Container></section>
  <FollowUpStory />
  {SHOW_INTERNATIONAL && <DestinationPaths />}
  <section className="home-forest border-b text-primary-foreground" aria-label="Visa Prepper AI video interview demonstration">
   <Container className="py-12 text-center sm:py-16">
    <p className="inline-flex items-center gap-2 text-sm font-semibold text-marigold"><Play className="size-4" aria-hidden="true" /> Full interview demonstration</p>
    <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">See how a practice interview feels.</h2>
    <p className="mx-auto mt-4 max-w-lg leading-relaxed text-primary-foreground/90">Watch the conversation. Then explore the feedback.</p>
    <div id="full-interview-video" className="mx-auto mt-7 w-full max-w-[1100px]"><ProductDemoVideo /></div>
    <div data-help-clearance className="mt-6 flex flex-wrap items-center justify-center gap-4">
     {SHOW_PREVIEW && <PreviewButton />}
     <Link href="/#interview-example" className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">See the feedback example <ArrowRight className="size-4" aria-hidden="true" /></Link>
    </div>
   </Container>
  </section>
  <InterviewSamples />
  <DocumentSamples showcase action={<UsHandoffButton intent="documents" label="Check My Application Free" />} />
  <section id="how-it-helps" className="scroll-mt-24 border-y bg-sage-soft">
   <Container className="py-12 sm:py-18">
    <SectionHeading eyebrow="How it works" title="Your next practice interview is three steps away."/>
    <ol className="mt-6 grid grid-cols-3 gap-3 sm:gap-8">
     {steps.map((title, index) => <li key={title} className="home-enter border-t border-primary/25 pt-4">
      <span className="grid size-9 place-items-center rounded-full bg-marigold font-semibold text-primary-hover" aria-hidden="true">{index + 1}</span>
      <h3 className="mt-4 font-display text-base font-semibold text-primary sm:text-xl">{title}</h3>
     </li>)}
    </ol>
    <div className="mt-5 flex flex-wrap items-center gap-4"><PreviewButton label="Try My Free Interview" /><Link href="/how-it-works" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">See how preparation works <ArrowRight className="size-4" aria-hidden="true" /></Link></div>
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
    <SectionHeading eyebrow="One-time plans" title="Give yourself more than one chance to get it right." description={SHOW_INTERNATIONAL ? "Practise, listen to the feedback and try again before interview day. Preparing a UK or European application? Compare document review plans instead." : "Start with a free Document Check or choose a complete interview package when you’re ready."}/>
    <div className="mt-8">{SHOW_PACKAGES || SHOW_INTERNATIONAL ? <DestinationPricing international={SHOW_INTERNATIONAL}/> : <Pricing showDetails={false}/>}</div>
   </Container>
  </section>
  <section id="languages"><Container className="py-14"><SectionHeading eyebrow="U.S. interview practice" title="Find your words. Not someone else’s." description="Hear a sample and practise explaining your circumstances in the language you feel most comfortable speaking."/><div className="mt-8"><LanguageWelcome/></div></Container></section>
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
  ].map(([slug,label])=><Link href={slug} key={slug} className="border-b py-3 font-semibold hover:text-primary hover:underline">{label} →</Link>)}</div><Link href="/blog" className="mt-6 inline-block underline">Explore all free visa preparation guides</Link></Container></section>
  <section className="bg-sage-soft"><Container className="py-14"><h2 className="max-w-3xl font-display text-3xl font-semibold">Help your applicants prepare. Earn when they join Visa Prepper.</h2><p className="mt-4 max-w-2xl text-lg">Do you help visa applicants or create visa content? Apply to become a partner. Earn commission on eligible paid referrals.</p><div className="mt-6"><LinkButton href="/partners/apply">Apply to Become a Partner</LinkButton></div></Container></section>
  <section id="faq" data-help-clearance className="scroll-mt-24"><Container className="grid gap-8 py-16 lg:grid-cols-[1fr_1.5fr]"><SectionHeading eyebrow="Before you begin" title="A few things to know."/><FAQAccordion items={getHomepageFaq(readiness)}/></Container></section>
  <section className="home-forest text-primary-foreground"><Container className="py-16 text-center sm:py-24"><h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold sm:text-4xl">Don’t wait until afterwards to wish you’d practised.</h2><p className="mx-auto mt-5 max-w-2xl text-lg">Find out what you’re doing well, what needs work and which questions you should be ready to answer.</p><div data-help-clearance className="mt-7 flex flex-wrap justify-center gap-3"><PreviewButton label="Start My Free Interview" /><UsHandoffButton intent="documents" label="Check My US Application" variant="secondary" /></div><p className="mt-5 text-sm">VisaPrepper. Practise before it matters.</p></Container></section>
 </>;
}
