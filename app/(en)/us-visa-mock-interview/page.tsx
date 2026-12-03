import { PreviewButton } from "@/components/marketing/PreviewButton";
import { FREE_PREVIEW_DESCRIPTION, FreePreviewDetails } from "@/components/marketing/FreePreviewDetails";
import { interviewAlternates } from "@/lib/seo/spanish";
import { SHOW_PREVIEW, US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";
import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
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

const PATH = "/us-visa-mock-interview";

export const metadata = buildPageMetadata({
  title: "US Visa Mock Interview Online: AI Video Practice",
  description:
    "Take a US visa mock interview on video. Questions follow your own application, with follow-ups and a scored report. Compare free preparation and full interview options.",
  path: PATH,
  languages: interviewAlternates(PATH),
});

const steps = [
  ["Choose your visa and language", "Pick your U.S. route (student, visitor, work, exchange or a supported family route) and practice in an available language."],
  ["Add your application details", "Your DS-160 answers and documents shape the questions, so you rehearse your own case instead of a generic list."],
  ["Answer on camera", "The AI interviewer asks a question, listens to your answer and follows up, the way a short consular conversation moves from topic to topic."],
  ["Read your report, then try again", "Each paid interview ends with a scored report that points to vague, missing or conflicting answers you can fix before the next attempt."],
];

const byVisa = [
  {
    name: "F-1 student visa mock interview",
    topics: "Why this university and course, who pays and how much, your study plans and what you will do after graduating.",
    page: "/visa-types/f1",
    guide: "/blog/f1-visa-mock-interview-online-7-day-plan",
    guideLabel: "F-1 7-day mock interview plan",
  },
  {
    name: "B1/B2 visitor visa mock interview",
    topics: "Purpose and length of the trip, who you will visit, who pays, your job and family at home, and earlier travel.",
    page: "/visa-types/b1-b2",
    guide: "/blog/b1-b2-visa-mock-interview-scenarios",
    guideLabel: "B1/B2 mock interview scenarios",
  },
  {
    name: "H-1B and H-4 mock interview",
    topics: "Your employer, role, project, salary and qualifications; for H-4, your spouse's job and your plans in the U.S.",
    page: "/visa-types/h1b",
    guide: "/blog/h1b-visa-interview-questions",
    guideLabel: "H-1B interview questions",
  },
  {
    name: "J-1 exchange visitor mock interview",
    topics: "Your program and sponsor, what you will do, how it is funded and your plans when the program ends.",
    page: "/visa-types/j1",
    guide: "/blog/j1-visa-interview-questions",
    guideLabel: "J-1 interview questions",
  },
];

const checks = [
  "Your answers match your DS-160 and the documents you will carry.",
  "Your first sentence answers the question that was asked.",
  "Amounts, dates and names are specific and consistent.",
  "You can handle a follow-up without changing your story.",
  "You sound clear and calm, not rehearsed or scripted.",
];

const faq = [
  {
    question: "Is there a free US visa mock interview?",
    answer:
      SHOW_PREVIEW ? FREE_PREVIEW_DESCRIPTION : "Eligible users can start with one free U.S. Document Check, preparation guides and a sample report. Full interviews are paid.",
  },
  {
    question: "Which US visa types can I practice?",
    answer:
      "Student (F-1), visitor (B1/B2), work (H-1B), dependent (H-4), exchange (J-1) and supported family routes. Questions follow the application details you provide for your own route.",
  },
  {
    question: "Can I take the mock interview in Urdu or Hindi?",
    answer:
      `Yes. U.S. interview practice is available in ${US_INTERVIEW_LANGUAGES}. For the real interview, follow the language instructions on your official appointment notice.`,
  },
  {
    question: "Is the mock interview the same as the real one?",
    answer:
      "No. It is practice. A consular officer can ask anything relevant to your case, and the officer alone decides. A mock interview helps you explain your true facts clearly and notice weak or inconsistent answers before the day.",
  },
  {
    question: "Can I use it from any country?",
    answer:
      "Yes. VisaPrepper supports U.S. visa applicants worldwide. Confirm your U.S. route and use your actual nationality in the app.",
  },
  {
    question: "Does a mock interview guarantee approval?",
    answer: "No. Preparation can make your answers clearer, but no tool or agent can promise a visa. The consular officer decides.",
  },
];

export default function UsVisaMockInterviewPage() {
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_URL}${PATH}#service`,
      name: `${SITE_NAME} US visa mock interview`,
      serviceType: "US visa mock interview practice (AI video)",
      url: `${SITE_URL}${PATH}`,
      description: "Online US visa mock interview on video, based on the applicant's own application, with follow-up questions and a scored feedback report.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Place", name: "Worldwide" },
    }} />
    <Container className="pt-8"><Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "US visa mock interview", path: PATH }]} /></Container>

    <Container className="py-12 sm:py-16">
      <SectionHeading titleAs="h1" eyebrow="US visa mock interview" title="A US visa mock interview on video, built from your own application." description="Practice the conversation before the real one: answer out loud, handle follow-up questions and see exactly which answers need work." />
      <div className="mt-7 flex flex-wrap gap-4">{SHOW_PREVIEW ? <PreviewButton label="Try My Free Mock Interview" /> : <UsHandoffButton intent="documents" label="Check my documents free" size="lg" variant="accent" />}<Link href="/pricing" className="self-center font-semibold text-primary underline underline-offset-4">Compare interview plans</Link></div>
      {SHOW_PREVIEW && <p className="mt-3 text-sm text-muted-foreground">Two spoken questions and personalised feedback. No payment required.</p>}

      <p className="mt-4 max-w-3xl text-sm text-muted-foreground">One free document check for eligible users. Full AI video mock interviews are included in paid U.S. plans. Independent practice tool, not affiliated with any government.</p>
      <FreePreviewDetails />
    </Container>

    <section className="bg-surface-muted"><Container className="py-12 sm:py-16">
      <SectionHeading eyebrow="How it works" title="What happens in a VisaPrepper mock interview" />
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">A good mock visa interview is not a list of questions to memorize. It is a rehearsal of your own facts: why you are traveling or studying, who pays, what ties you have at home and what you will do next. VisaPrepper runs that rehearsal as an online video interview with an AI interviewer, using the details from your DS-160, so the questions sound like your case and not someone else&apos;s.</p>
      <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{steps.map(([title, text], i) => <li key={title} className="rounded-2xl border bg-surface p-6"><p className="text-sm font-bold text-primary">Step {i + 1}</p><h3 className="mt-2 text-xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></li>)}</ol>
      <Link href="/how-it-works" className="mt-6 inline-block font-semibold text-primary underline underline-offset-4">See the full walkthrough</Link>
    </Container></section>

    <Container className="py-12 sm:py-16">
      <SectionHeading eyebrow="By visa type" title="Mock interview questions for your visa" description="The topics below are the ones applicants most often need to explain. Your own interview follows your application, so the exact questions will differ." />
      <div className="mt-8 grid gap-5 md:grid-cols-2">{byVisa.map(v => <article key={v.name} className="rounded-2xl border bg-surface p-6"><h2 className="text-2xl font-semibold">{v.name}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{v.topics}</p><div className="mt-5 flex flex-wrap gap-x-5 gap-y-2"><Link href={v.page} className="font-semibold text-primary underline underline-offset-4">About this visa</Link><Link href={v.guide} className="font-semibold text-primary underline underline-offset-4">{v.guideLabel}</Link></div></article>)}</div>
      <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">Looking for the questions themselves? Start with our <Link href="/blog/us-visa-interview-questions" className="text-primary underline">US visa interview questions guide</Link>, then practice answering them out loud.</p>
    </Container>

    <section className="bg-sage-soft"><Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-3xl font-semibold">What a good mock interview checks</h2>
        <ul className="mt-6 space-y-3">{checks.map(c => <li key={c} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span className="leading-relaxed">{c}</span></li>)}</ul>
      </div>
      <div>
        <h2 className="font-display text-3xl font-semibold">Mock interview or question list?</h2>
        <p className="mt-5 leading-relaxed text-muted-foreground">A question list tells you the topics. A mock interview shows how your answer actually sounds when you say it out loud, under a little pressure, and what happens when the next question builds on your last answer. That is where most applicants discover a vague funding answer, a date that doesn&apos;t match the form or a plan they have never explained in one sentence.</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">Practicing with a family member helps too. An AI video mock interview adds questions drawn from your application, consistent follow-ups and a written report you can review afterwards. Read more about <Link href="/ai-visa-interview" className="text-primary underline">how AI visa interview practice works</Link>.</p>
      </div>
    </Container></section>

    <Container className="py-12 sm:py-16">
      <h2 className="font-display text-3xl font-semibold">Plan your practice</h2>
      <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">Most applicants get the most from two or three mock interviews spread over a week: one to find the weak answers, one after fixing them, and one close to the day. Our <Link href="/blog/how-to-practice-for-us-visa-interview" className="text-primary underline">guide to practicing for a US visa interview</Link> sets out a simple daily routine, and the <Link href="/blog/us-visa-interview-preparation-checklist" className="text-primary underline">US visa interview preparation checklist</Link> covers what to do 30 days, 7 days and the night before. If you were refused before, start with the <Link href="/blog/214b-visa-refusal-guide" className="text-primary underline">214(b) refusal guide</Link>.</p>
      <div className="mt-8 max-w-3xl"><FAQAccordion items={faq} /></div>
    </Container>

    <CTASection title="Hear the next question for yourself." description="Start with free preparation. Choose a full interview plan when you want more time to rehearse and a detailed report." />
  </>;
}
