import { handoffUrl, parseSuggestion, DESTINATION_NAMES, FROM_PATH, REVIEW_ROUTES, V2_UTM_KEYS } from "@/lib/config/handoff";
import { DESTINATION_OFFERS } from "@/lib/config/destination-offers";
import { LinkButton } from "@/components/ui/Button";
import { PaymentTrust } from "@/components/marketing/PaymentTrust";
import { RELEASE } from "@/lib/config/marketing-release";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CtaButton } from "@/components/layout/CtaButton";
import { buildPageMetadata } from "@/lib/seo/metadata";
export const dynamic = "force-dynamic";
export const metadata = { ...buildPageMetadata({ title: "Start your preparation", description: "Continue to the VisaPrepper application to sign in or create an account, then choose your preparation.", path: "/start" }), robots: { index: false, follow: true } };
function loopbackAppOrigin() {
  try {
    const url = new URL(process.env.MARKETING_LOCAL_APP_ORIGIN ?? "");
    if (url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) &&
      url.port && url.href === `${url.origin}/`) return url.origin;
  } catch { /* No local app is configured. */ }
}

export default async function StartPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const search = await searchParams;
  const intent = search.intent;
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) if (typeof value === "string") params.set(key, value);
  const suggestion = RELEASE.localReview ? parseSuggestion(params, { includeStagedRoutes: true }) : null;
  if (suggestion) {
    const plan = Object.values(DESTINATION_OFFERS).find(offer => "id" in offer && offer.id === suggestion.package);
    const names = { preview: "Free interview preview", documents: "U.S. Document Check", interview: "U.S. interview preparation", review: "International application review" };
    const from = params.get("from") ?? "";
    const utm = Object.fromEntries(V2_UTM_KEYS.map(key => [key, params.get(key) ?? undefined]));
    const firstUtm = Object.fromEntries(V2_UTM_KEYS.map(key => [key, params.get(`first_${key}`) ?? undefined]));
    const appOrigin = loopbackAppOrigin();
    const blocked = REVIEW_ROUTES.some(route => route.appBlocked && route.destination === suggestion.destination && route.category === suggestion.category);
    const context = { from: FROM_PATH.test(from) ? from : undefined, utm, firstUtm };
    const localPath = handoffUrl(suggestion, { ...context, localReview: true });
    const target = appOrigin && !blocked ? handoffUrl(suggestion, { ...context, appOrigin }) : undefined;
    return <Container className="max-w-3xl py-12 sm:py-16">
      <p className="section-eyebrow text-sm font-semibold text-primary">Local handoff review</p>
      <h1 className="mt-4 font-display text-4xl font-semibold text-primary">{names[suggestion.intent]}</h1>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">New applicants sign up and confirm their destination and visa category before the app opens the suggested task. Returning applicants keep their active application and continue when the task fits it.</p>
      <dl className="mt-6 grid gap-4 rounded-2xl border bg-surface p-5 text-sm sm:grid-cols-2">
        <div><dt className="text-muted-foreground">Destination suggestion</dt><dd className="mt-1 font-semibold">{suggestion.destination === "US" ? "United States" : DESTINATION_NAMES[suggestion.destination]}</dd></div>
        <div><dt className="text-muted-foreground">Visa category suggestion</dt><dd className="mt-1 font-semibold">{suggestion.category ?? "Choose in the app"}</dd></div>
        {plan && <div><dt className="text-muted-foreground">Preselected package</dt><dd className="mt-1 font-semibold">{plan.name}</dd></div>}
        {suggestion.promo && <div><dt className="text-muted-foreground">Promo prefill</dt><dd className="mt-1 font-semibold">{suggestion.promo} · apply in the app</dd></div>}
      </dl>
      <p className="mt-5 text-sm font-semibold text-primary">App signup path</p>
      <code className="mt-2 block break-all rounded-xl border bg-sage-soft p-4 text-xs">{localPath.replace(/^\/start\?/, "/signup?")}</code>
      <div className="mt-6 flex flex-wrap gap-3">
        {target && <LinkButton href={target} external variant="accent">Continue to local app</LinkButton>}
        <LinkButton href={suggestion.intent === "review" ? "/pricing#international" : "/pricing"} variant="secondary">Back to preparation plans</LinkButton>
      </div>
      {!target && <p className="mt-4 text-sm text-muted-foreground">{blocked ? "This route is shown for review. Access in the app still needs release approval." : "This preview shows the link without opening a live app or checkout."}</p>}
      {plan && <PaymentTrust className="mt-6" />}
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
