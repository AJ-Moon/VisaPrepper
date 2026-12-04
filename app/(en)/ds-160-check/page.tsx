import Link from "next/link";
import { Check, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/marketing/CTASection";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import { JsonLd, buildFaqJsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/config/site";
import { US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";

const PATH = "/ds-160-check";

export const metadata = buildPageMetadata({
  title: "DS-160 Check: Review Your Form Before the Interview",
  description:
    "Compare your DS-160 PDF with your passport, travel, funding, work and study documents. Find missing or conflicting details before your US visa interview.",
  path: PATH,
});

const compares = [
  ["Name and passport", "Spelling, date of birth and passport number against the passport you will carry."],
  ["Travel plan", "Purpose, arrival date, length of stay and U.S. address against your bookings, invitation or school documents."],
  ["Who is paying", "The payer named on the form against bank statements, sponsor documents or an I-20 funding section."],
  ["Work and study", "Employer, job title, salary, school and dates against letters, payslips and admission records."],
  ["U.S. contact", "The person or organization named on the form against the invitation, I-20, DS-2019 or petition."],
  ["Earlier travel", "Previous U.S. visits and visas, as declared, against the passport pages and records you upload."],
];

const steps = [
  ["Complete the official DS-160", "Fill in and submit the form on the State Department's Consular Electronic Application Center. VisaPrepper never fills in or submits it for you."],
  ["Save the application PDF", "Keep the confirmation page and a PDF of your application. The check reads one DS-160 (or DS-260) PDF per U.S. Check."],
  ["Upload it with your documents", "Add the supporting records that relate to your answers: passport, financial evidence, letters, school or petition documents."],
  ["Read the findings, then practice", "See which details differ, which are missing and what to confirm. Then rehearse explaining the same facts in a mock interview."],
];

const does = [
  "Compares the facts on your DS-160 with the documents you upload",
  "Flags differences in names, dates, amounts, employers, schools and contacts",
  "Points out details your uploaded documents do not show",
  "Explains each finding with a practical next step",
];
const doesNot = [
  "Fill in, edit or submit your DS-160",
  "Replace the official State Department instructions or your embassy's checklist",
  "Certify a document or decide whether you qualify for a visa",
  "Promise an approval: the consular officer decides",
];

const guides = [
  ["How to fill out the DS-160 form", "/blog/how-to-fill-ds-160-form", "Section by section, from the Application ID to the confirmation page."],
  ["DS-160 mistakes and how to correct them", "/blog/ds-160-mistakes-and-corrections", "What to do when you spot an error before or after you submit."],
  ["Keep your DS-160 and interview answers consistent", "/blog/ds-160-interview-consistency", "Why the officer may ask about what you wrote, and how to prepare."],
  ["US visa interview documents checklist", "/blog/us-visa-interview-documents-checklist", "What to organize for student, visitor, work and family cases."],
];

const faq = [
  {
    question: "What is a DS-160 check?",
    answer:
      "It is a review of your completed DS-160 against your own supporting documents. VisaPrepper reads your DS-160 PDF and the records you upload, then shows where names, dates, amounts or other details differ, or where a detail is not shown. It is preparation feedback, not an official review.",
  },
  {
    question: "Is the DS-160 check free?",
    answer:
      "Eligible accounts get one free U.S. Document Check, which can be used for a DS-160. Paid plans add more checks and full AI video mock interviews. See the pricing page for current plans.",
  },
  {
    question: "Can VisaPrepper fill in or submit my DS-160?",
    answer:
      "No. You complete and submit the DS-160 yourself on the State Department's official site. VisaPrepper only compares the information in your completed form with your documents.",
  },
  {
    question: "I found a mistake after submitting my DS-160. What now?",
    answer:
      "A submitted DS-160 cannot be edited. Follow the State Department's instructions and your embassy or consulate's guidance on whether to complete a new form and update your appointment. Our DS-160 mistakes guide explains the options.",
  },
  {
    question: "Which visas does the DS-160 check support?",
    answer:
      "Supported U.S. routes include F-1 student, B1/B2 visitor, H-1B, H-4, J-1 and supported family routes. Immigrant cases use the DS-260 instead. The app confirms which form your route needs.",
  },
  {
    question: "Can I use it from any country?",
    answer:
      "Yes. VisaPrepper supports U.S. visa applicants worldwide. Confirm your U.S. route and enter your actual nationality in the app.",
  },
];

export default function Ds160CheckPage() {
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_URL}${PATH}#service`,
      name: `${SITE_NAME} DS-160 check`,
      serviceType: "DS-160 and supporting document consistency check",
      url: `${SITE_URL}${PATH}`,
      description: "Compares a completed DS-160 application PDF with the applicant's supporting documents and explains missing, unclear or conflicting details before a U.S. visa interview. Not affiliated with the U.S. government.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Place", name: "Worldwide" },
    }} />
    <JsonLd data={buildFaqJsonLd(faq)} />
    <Container className="pt-8"><Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "DS-160 check", path: PATH }]} /></Container>

    <Container className="py-12 sm:py-16">
      <SectionHeading titleAs="h1" eyebrow="DS-160 check" title="Check your DS-160 against your documents before the interview." description="Upload your completed DS-160 and the records behind your answers. See which details match, which differ and what to confirm before you face the officer." />
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">The DS-160 is the form a U.S. consular officer may have in front of them during your interview. If your form says one salary and your letter says another, or your travel dates moved after you submitted, you want to know before the interview, not during it. A VisaPrepper DS-160 check reads your form next to your passport, financial records, letters and school or petition documents, and lists each difference with a plain explanation.</p>
      <div className="mt-7 flex flex-wrap gap-4"><UsHandoffButton intent="documents" label="Check my DS-160 free" size="lg" variant="accent" /><Link href="/blog/how-to-fill-ds-160-form" className="self-center font-semibold text-primary underline underline-offset-4">How to fill out the DS-160</Link></div>
      <p className="mt-4 max-w-3xl text-sm text-muted-foreground">One free U.S. Document Check for eligible accounts. Independent preparation tool, not affiliated with the U.S. Department of State or any embassy.</p>
    </Container>

    <section className="bg-surface-muted"><Container className="py-12 sm:py-16">
      <SectionHeading eyebrow="What it compares" title="Six places a DS-160 and its documents often disagree" />
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{compares.map(([title, text]) => <article key={title} className="rounded-2xl border bg-surface p-6"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></article>)}</div>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">A difference is not automatically an error. A date can change for a good reason. The check shows you where the records tell different stories so you can confirm the facts and be ready to explain them truthfully.</p>
    </Container></section>

    <Container className="py-12 sm:py-16">
      <SectionHeading eyebrow="How it works" title="From the official form to a clear list of what to check" />
      <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{steps.map(([title, text], i) => <li key={title} className="rounded-2xl border bg-surface p-6"><p className="text-sm font-bold text-primary">Step {i + 1}</p><h3 className="mt-2 text-xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></li>)}</ol>
      <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">The official DS-160 is completed on the <a href="https://ceac.state.gov/genniv/" className="text-primary underline" rel="noopener noreferrer">Consular Electronic Application Center</a>. For the State Department&apos;s own answers about the form, read the <a href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/forms/ds-160-online-nonimmigrant-visa-application/ds-160-faqs.html" className="text-primary underline" rel="noopener noreferrer">DS-160 FAQs</a>.</p>
    </Container>

    <section className="bg-sage-soft"><Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-2">
      <div><h2 className="font-display text-3xl font-semibold">What the DS-160 check does</h2><ul className="mt-6 space-y-3">{does.map(c => <li key={c} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span className="leading-relaxed">{c}</span></li>)}</ul></div>
      <div><h2 className="font-display text-3xl font-semibold">What it does not do</h2><ul className="mt-6 space-y-3">{doesNot.map(c => <li key={c} className="flex gap-3"><X className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" /><span className="leading-relaxed">{c}</span></li>)}</ul></div>
    </Container></section>

    <Container className="py-12 sm:py-16">
      <h2 className="font-display text-3xl font-semibold">After the check: practice the interview</h2>
      <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">A consistent form is half the preparation. The other half is explaining the same facts out loud when the officer asks. A <Link href="/us-visa-mock-interview" className="text-primary underline">US visa mock interview</Link> on VisaPrepper builds its questions from your application, follows up on your answers and gives you a report. U.S. interview practice is available in {US_INTERVIEW_LANGUAGES}. <Link href="/pricing" className="text-primary underline">Compare plans</Link>.</p>
      <h2 className="mt-12 font-display text-3xl font-semibold">DS-160 guides</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">{guides.map(([title, href, text]) => <Link key={href} href={href} className="rounded-2xl border bg-surface p-6 hover:border-primary"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></Link>)}</div>
      <div className="mt-10 max-w-3xl"><FAQAccordion items={faq} /></div>
      <p className="mt-6 max-w-3xl text-sm text-muted-foreground">Read how the U.S. Document Check works on the <Link href="/document-checks" className="underline">document checks page</Link> and how uploads are handled in our <Link href="/privacy" className="underline">privacy policy</Link>.</p>
    </Container>

    <CTASection title="Know what your DS-160 says before your interview." description="Use your free U.S. Document Check on your DS-160 and supporting documents. Then practice explaining the same facts out loud." />
  </>;
}
