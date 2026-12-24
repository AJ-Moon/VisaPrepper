import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/config/site";
import { SOCIAL_LINKS } from "@/lib/config/offering";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd, JsonLd } from "@/lib/seo/json-ld";

const PAGE = {
  title: "Contact Visa Prepper",
  description: "Contact the VisaPrepper team by email or WhatsApp for help choosing a package, using your account or billing. Use the secure app for visa documents.",
  path: "/contact",
};
export const metadata: Metadata = buildPageMetadata(PAGE);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildWebPageJsonLd({ type: "ContactPage", path: PAGE.path, name: PAGE.title, description: PAGE.description })} />
      <Container className="pt-8">
        <Breadcrumbs entries={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      </Container>

      <Container className="py-14 sm:py-20">
        <SectionHeading
          titleAs="h1"
          eyebrow="Contact"
          title="Get in touch"
          description="Need help choosing a package or using your account? Send us a message."
        />

        <div className="mt-9 grid gap-5 md:grid-cols-2">
        <div className="min-w-0 rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-marigold-soft">
            <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-primary">Email us</h2>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block break-all text-lg font-medium text-teal hover:text-primary-hover">
            {CONTACT_EMAIL}
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            For account or billing questions, please include the email
            address associated with your Visa Prepper account so we can help
            faster.
          </p>
        </div>
        <div data-help-clearance className="min-w-0 rounded-3xl border bg-sage-soft p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-primary">Help on WhatsApp</h2>
          <p className="mt-2 text-lg font-semibold text-primary">{WHATSAPP_NUMBER}</p>
          <div className="mt-3"><WhatsAppButton /></div>
          <p className="mt-4 text-sm leading-relaxed">Do not send passports, bank statements or payment details through WhatsApp. Use the secure app for documents.</p>
        </div>
        </div>
        <div className="mt-8 max-w-md">
          <h2 className="font-semibold">Follow @visaprepper</h2>
          <p className="mt-2 text-sm text-muted-foreground">Preparation tips and news about new countries and languages.</p>
          <div className="mt-4 flex flex-wrap gap-5">{SOCIAL_LINKS.map((link) => <a className="text-sm font-medium text-teal underline underline-offset-4" key={link.label} href={link.href} rel="noopener noreferrer">{link.label}</a>)}</div>
        </div>
      </Container>
    </>
  );
}
