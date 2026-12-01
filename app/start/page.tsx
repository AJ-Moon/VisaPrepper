import { PaymentTrust } from "@/components/marketing/PaymentTrust";
import { RELEASE } from "@/lib/config/marketing-release";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CtaButton } from "@/components/layout/CtaButton";
import { buildPageMetadata } from "@/lib/seo/metadata";
export const dynamic = "force-dynamic";
export const metadata = { ...buildPageMetadata({ title: "Start your preparation", description: "Continue to the VisaPrepper application to sign in or create an account, then choose your preparation.", path: "/start" }), robots: { index: false, follow: true } };
export default async function StartPage({ searchParams }: { searchParams: Promise<{ intent?: string }> }) {
  const intent = (await searchParams).intent;
  if (RELEASE.localReview && intent === "preview") {
    return <Container className="max-w-3xl py-12 sm:py-16">
      <p className="section-eyebrow text-sm font-semibold text-primary">Local design review</p>
      <h1 className="mt-4 font-display text-4xl font-semibold text-primary">Try a free interview preview.</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">This is the planned handoff. In the released application, sign in or create an account so the app can check your eligibility and guide you to the preview.</p>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">This local website does not start an interview. You can review how the preview and full interview plans differ.</p>
      <Link href="/pricing#free-experience" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground">See the Free Experience</Link>
    </Container>;
  }
  const free = intent === "free";
  return <Container className="max-w-3xl py-12 sm:py-16">
    <p className="text-sm font-semibold text-primary">Continue to VisaPrepper</p>
    <h1 className="mt-3 font-display text-4xl font-semibold">{free ? "Start with your documents." : "Prepare around your own application."}</h1>
    <p className="mt-5 text-lg leading-relaxed">Sign in or create an account in the application, then choose document review or interview practice. Existing signed-in applicants follow the app&apos;s own landing flow.</p>
    <p className="mt-5 leading-relaxed">{free ? "One free document check reviews your selected bundle. The app asks for required route facts; optional profile details can be reviewed separately." : "$44 USD once includes six AI video interviews, ten document checks and 90 days from purchase. Sign in to purchase through Stripe checkout in the app."}</p>
    <div className="mt-7"><CtaButton label="Continue to the app" intent={free ? "free" : "paid"} size="lg" /></div>
    {!free && <PaymentTrust className="mt-6" />}
    <p className="mt-5 text-sm text-muted-foreground">No payment or document upload takes place on this website. Use the secure app for uploads; do not send visa documents through email or WhatsApp.</p>
    <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm"><Link href="/document-checks" className="underline">About document checks</Link><Link href="/pricing" className="underline">Package details</Link><Link href="/blog" className="underline">Free guides</Link><Link href="/privacy" className="underline">Privacy</Link><Link href="/terms" className="underline">Terms</Link></div>
  </Container>;
}
