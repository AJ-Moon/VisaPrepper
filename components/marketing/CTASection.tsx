import { SHOW_INTERNATIONAL, SHOW_PREVIEW } from "@/lib/config/marketing-release";
import { PreviewButton } from "@/components/marketing/PreviewButton";
import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/Button";
import { CTA_SECONDARY_LABEL } from "@/lib/config/site";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import type { UsCategory } from "@/lib/config/handoff";

export function CTASection({
  title,
  description,
  category,
  europe = false,
}: {
  title: string;
  description: string;
  category?: UsCategory;
  europe?: boolean;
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
        <div data-help-clearance className="mt-2 flex flex-col gap-3 sm:flex-row">
          {europe ? <>
            {SHOW_INTERNATIONAL && <LinkButton href={DESTINATION_LINKS.schengen} size="lg" variant="accent">Explore European Application Reviews</LinkButton>}
            <LinkButton href="#how-to-prepare-honestly" size="lg" variant={SHOW_INTERNATIONAL ? "outline" : "accent"} className={SHOW_INTERNATIONAL ? "border-primary-foreground/40 text-primary-foreground hover:bg-white/10" : undefined}>Read the preparation checklist</LinkButton>
          </> : <>
            {SHOW_PREVIEW ? <PreviewButton category={category} /> : <UsHandoffButton intent="documents" category={category} label="Check my documents free" size="lg" variant="accent" />}
            <LinkButton
              href={category ? `/pricing?category=${category}` : "/#pricing"}
              variant="outline"
              size="lg"
              className="border-primary-foreground/40 text-primary-foreground hover:bg-white/10"
            >
              {CTA_SECONDARY_LABEL}
            </LinkButton>
          </>}
        </div>
        {!europe && <p className="max-w-xl text-sm leading-relaxed text-primary-foreground/85">Continue to the app to sign in or create an account. Eligible applicants can start free. Complete interviews and their detailed reports are paid.</p>}
      </Container>
    </section>
  );
}
