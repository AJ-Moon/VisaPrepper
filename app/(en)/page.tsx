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
import { SHOW_PACKAGES, SHOW_INTERNATIONAL, SHOW_PREVIEW, US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";
import { ApplicantConcerns, PreparationStakes, InterviewFilmCover, FollowUpStory } from "@/components/marketing/InterviewStory";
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
  ["Tell us about your application", "Choose your visa category and confirm the details you want to practise explaining."],
  ["Answer realistic questions", "Speak in your own words. The interviewer follows up on what you say."],
  ["Know what needs work", "Use your feedback to choose one detail to clarify before you practise again."],
];

export default function Home() {
 const readiness = getMarketingCatalog();
 return <>
  <JsonLd data={buildSoftwareApplicationJsonLd(buildPricingCatalog(readiness))}/><JsonLd data={buildWebsiteJsonLd()}/>
  <section className="hero-grid relative overflow-hidden border-b bg-background" aria-labelledby="hero-title">
   <Container className="relative grid items-center gap-8 py-9 sm:py-14 md:grid-cols-[1.2fr_0.8fr] md:gap-8 lg:gap-12">
    <div className="min-w-0">
     <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary"><span className="h-0.5 w-9 shrink-0 bg-marigold" aria-hidden="true"/>U.S. visa interview preparation · Worldwide</p>
     <h1 id="hero-title" className="campaign-title">
      Months of preparation.<br/>Thousands spent.<br/><span>Minutes to make your case.</span>
     </h1>
     <p className="mt-5 max-w-[48ch] leading-relaxed text-muted-foreground sm:text-lg">You’ve worked too hard to walk in unprepared. Practise realistic visa interviews based on your own application, face unexpected follow-ups and discover what needs improvement before interview day.</p>
     <div data-help-clearance className="mt-6 grid gap-2.5 min-[440px]:flex min-[440px]:flex-wrap">
      {SHOW_PREVIEW ? <><PreviewButton label="Try My Free Mock Interview" /><LinkButton href="#how-it-helps" variant="secondary" size="lg">See How It Works</LinkButton></> : <>
       <UsHandoffButton intent="documents" variant="accent" label="Check my documents free" size="lg" />
       <CtaButton label="Explore interview practice" size="lg" className="border bg-surface text-primary hover:bg-sage-soft"/>
      </>}
     </div>
     {SHOW_PREVIEW && <p className="mt-3 text-sm text-muted-foreground">Two questions. Personalised feedback. No payment required.</p>}
     <a href="#languages" className="mt-3 inline-block text-sm font-medium text-primary underline decoration-marigold underline-offset-4">Hear samples in {US_INTERVIEW_LANGUAGES}</a>
     {SHOW_INTERNATIONAL && <p className="mt-2 text-sm text-muted-foreground">Applying elsewhere? <a href="#destination-paths" className="text-primary underline underline-offset-4">Explore UK and European reviews</a>.</p>}
    </div>
    <InterviewFilmCover />
   </Container>
  </section>
  <ApplicantConcerns />
  {SHOW_INTERNATIONAL && <DestinationPaths />}
  <PreparationStakes />
  <section id="features" className="scroll-mt-24 bg-surface">
   <Container className="grid gap-8 py-12 sm:py-18 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
    <div>
     <SectionHeading eyebrow="Built around your application" title="Stop preparing someone else’s answers." description="A video can show you how someone else answered. A question list can help you start. Neither hears your explanation. Here, your university, your travel plans and your funding shape the conversation."/>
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
  <FollowUpStory />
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
  <DocumentSamples showcase action={<UsHandoffButton intent="documents" label="Check My Application Free" />} />
  <InterviewSamples />
  <section id="how-it-helps" className="scroll-mt-24 border-y bg-sage-soft">
   <Container className="py-12 sm:py-18">
    <SectionHeading eyebrow="How it works" title="Your next practice interview is three steps away."/>
    <ol className="mt-7 grid gap-6 md:grid-cols-3 md:gap-8">
     {steps.map(([title, description], index) => <li key={title} className="home-enter border-t border-primary/25 pt-4">
      <span className="grid size-9 place-items-center rounded-full bg-marigold font-semibold text-primary-hover" aria-hidden="true">{index + 1}</span>
      <h3 className="mt-4 font-display text-xl font-semibold text-primary">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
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
  ].map(([slug,label])=><Link href={slug} key={slug} className="rounded-2xl border bg-surface p-6 font-semibold hover:border-primary">{label} →</Link>)}</div><Link href="/blog" className="mt-6 inline-block underline">Explore all free visa preparation guides</Link></Container></section>
  <section className="bg-sage-soft"><Container className="py-14"><h2 className="max-w-3xl font-display text-3xl font-semibold">Help your applicants prepare. Earn when they join Visa Prepper.</h2><p className="mt-4 max-w-2xl text-lg">Do you help visa applicants or create visa content? Apply to become a partner. Earn commission on eligible paid referrals.</p><div className="mt-6"><LinkButton href="/partners/apply">Apply to Become a Partner</LinkButton></div></Container></section>
  <section id="faq" data-help-clearance className="scroll-mt-24"><Container className="grid gap-8 py-16 lg:grid-cols-[1fr_1.5fr]"><SectionHeading eyebrow="Before you begin" title="A few things to know."/><FAQAccordion items={getHomepageFaq(readiness)}/></Container></section>
  <section className="home-forest text-primary-foreground"><Container className="py-16 text-center sm:py-24"><h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold sm:text-4xl">Don’t wait until after your interview to wish you’d practised.</h2><p className="mx-auto mt-5 max-w-2xl text-lg">Find out what you’re doing well, what needs work and which questions you should be ready to answer.</p><div data-help-clearance className="mt-7 flex flex-wrap justify-center gap-3"><PreviewButton label="Start My Free Interview" /><UsHandoffButton intent="documents" label="Check My US Application" variant="secondary" /></div><p className="mt-5 text-sm">VisaPrepper. Practise before it matters.</p></Container></section>
 </>;
}
