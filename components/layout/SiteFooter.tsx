import { PaymentTrust } from "@/components/marketing/PaymentTrust";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { SITE_INTERVIEW_LOCALES, SHOW_INTERNATIONAL, RELEASE } from "@/lib/config/marketing-release";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/config/offering";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/ui/Logo";
import { LanguageChip } from "@/components/marketing/LanguageChip";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_URL,
  FOOTER_LEGAL_LINKS,
  FOOTER_PRODUCT_LINKS,
  SITE_NAME,
  WHATSAPP_NUMBER,
} from "@/lib/config/site";

export function SiteFooter() {
  return (
    <footer data-help-clearance className="bg-charcoal-800 text-on-charcoal">
      <Container className="grid gap-10 py-14 sm:py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo onCharcoal />
          <p className="mt-4 text-sm leading-relaxed text-on-charcoal-muted">
            Complete AI video visa interviews built around your own application.
          </p>
          <p className="mt-6 text-sm text-on-charcoal-muted">
            U.S. visa preparation for applicants worldwide. Choose “Another country” in the app, then select your actual nationality. UK and European routes have country-specific eligibility.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {SITE_INTERVIEW_LOCALES.map((locale) => (
              <li key={locale.code}>
                <LanguageChip locale={locale} size="sm" onCharcoal />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-on-charcoal-muted">English across supported interview routes. {RELEASE.spanish ? "Urdu, Hindi and Spanish" : "Urdu and Hindi"} for U.S. interviews.</p>
          <nav aria-label="Social media" className="mt-6 flex flex-wrap gap-4">
            {SOCIAL_LINKS.map((link) => <a key={link.label} href={link.href} rel="noopener noreferrer" className="text-sm text-on-charcoal-muted underline-offset-4 hover:text-on-charcoal hover:underline">{link.label}</a>)}
          </nav>
          <p className="mt-2 text-xs text-on-charcoal-muted">@visaprepper</p>
        </div>

        <div>
          <h2 className="footer-heading text-sm font-semibold text-on-charcoal">Product</h2>
          <ul className="mt-4 space-y-3">
            {SHOW_INTERNATIONAL && <><li><Link href={DESTINATION_LINKS.uk} className="text-sm text-on-charcoal-muted hover:text-on-charcoal">UK application review</Link></li><li><Link href={DESTINATION_LINKS.schengen} className="text-sm text-on-charcoal-muted hover:text-on-charcoal">Schengen application review</Link></li></>}
            {FOOTER_PRODUCT_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-on-charcoal-muted transition-colors hover:text-on-charcoal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-heading text-sm font-semibold text-on-charcoal">Company</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <Link
                href="/about"
                className="text-sm text-on-charcoal-muted transition-colors hover:text-on-charcoal"
              >
                About
              </Link>
            </li>
            {FOOTER_LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-on-charcoal-muted transition-colors hover:text-on-charcoal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm text-on-charcoal-muted transition-colors hover:text-on-charcoal"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a
                href={CONTACT_PHONE_URL}
                className="whitespace-nowrap text-sm text-on-charcoal-muted underline-offset-4 transition-colors hover:text-on-charcoal hover:underline"
              >
                {WHATSAPP_NUMBER}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-border-on-charcoal">
        <Container className="pt-4"><PaymentTrust tone="dark" className="border-0 px-0 py-1 text-xs" /></Container>
        <Container className="flex flex-col gap-3 py-6 text-xs leading-relaxed text-on-charcoal-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p className="max-w-2xl sm:text-end">
            {SITE_NAME} is an independent preparation tool, not an embassy
            or government service. Preparation does not guarantee visa approval.
          </p>
        </Container>
      </div>
    </footer>
  );
}
