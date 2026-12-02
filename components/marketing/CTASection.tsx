import { SHOW_PREVIEW } from "@/lib/config/marketing-release";
import { PreviewButton } from "@/components/marketing/PreviewButton";
import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";
import { CTA_SECONDARY_LABEL } from "@/lib/config/site";

export function CTASection({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="brand-cta proof-stage bg-primary">
      <Container className="flex flex-col items-center gap-5 py-14 text-center sm:py-18">
        <h2 className="max-w-2xl text-balance font-display text-3xl font-semibold text-primary-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
          {description}
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          {SHOW_PREVIEW ? <PreviewButton /> : <UsHandoffButton intent="documents" label="Check my documents free" size="lg" variant="accent" />}
          <LinkButton
            href="/#pricing"
            variant="outline"
            size="lg"
            className="border-primary-foreground/40 text-primary-foreground hover:bg-white/10"
          >
            {CTA_SECONDARY_LABEL}
          </LinkButton>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-primary-foreground/85">Continue to the app to sign in or create an account. Eligible applicants can start free. Complete interviews and their detailed reports are paid.</p>
      </Container>
    </section>
  );
}
