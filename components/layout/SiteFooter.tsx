import { PaymentTrust } from "@/components/marketing/PaymentTrust";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";
import { SITE_INTERVIEW_LOCALES, SHOW_INTERNATIONAL } from "@/lib/config/marketing-release";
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

const resourcePaths = new Set(["/blog", "/#faq", "/languages", "/visa-interview-practice/india", "/visa-interview-practice/pakistan", "/blog/how-to-fill-ds-160-form", "/blog/uk-visa-documents-checklist", "/blog/schengen-visa-documents-checklist"]);
const companyPaths = new Set(["/partners", "/contact"]);
const productLinks = FOOTER_PRODUCT_LINKS.filter(link => !resourcePaths.has(link.href) && !companyPaths.has(link.href));
const resourceLinks = FOOTER_PRODUCT_LINKS.filter(link => resourcePaths.has(link.href));
const companyLinks = FOOTER_PRODUCT_LINKS.filter(link => companyPaths.has(link.href));

export function SiteFooter() {
  return (
    <footer data-help-clearance className="bg-charcoal-800 text-on-charcoal">
      <Container className="grid grid-cols-2 gap-x-5 gap-y-8 py-12 sm:gap-x-8 sm:py-16 lg:grid-cols-[1.35fr_1fr_0.9fr_0.95fr]">
        <div className="col-span-full max-w-sm lg:col-span-1">
          <Logo onCharcoal />
          <p className="mt-4 text-sm leading-relaxed text-on-charcoal-muted">
            Complete AI video visa interviews built around your own application.
          </p>
          <p className="mt-6 text-sm text-on-charcoal-muted">
            U.S. visa preparation for applicants worldwide. UK and European routes have country-specific eligibility.
          </p>
          <p className="mt-5 text-sm font-semibold text-on-charcoal">U.S. interview languages</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {SITE_INTERVIEW_LOCALES.map((locale) => (
              <li key={locale.code}>
                <LanguageChip locale={locale} size="sm" onCharcoal showStatus={false} />
              </li>
            ))}
          </ul>
          <nav aria-label="Social media" className="mt-6 flex flex-wrap gap-4">
            {SOCIAL_LINKS.map((link) => <a key={link.label} href={link.href} rel="noopener noreferrer" className="text-sm text-on-charcoal-muted underline-offset-4 hover:text-on-charcoal hover:underline">{link.label}</a>)}
          </nav>
          <p className="mt-2 text-xs text-on-charcoal-muted">@visaprepper</p>
        </div>

        <div>
          <h2 className="footer-heading text-sm font-semibold text-on-charcoal">Product</h2>
          <ul className="mt-4 space-y-3">
            {SHOW_INTERNATIONAL && <><li><Link href={DESTINATION_LINKS.uk} className="text-sm text-on-charcoal-muted hover:text-on-charcoal">UK application review</Link></li><li><Link href={DESTINATION_LINKS.schengen} className="text-sm text-on-charcoal-muted hover:text-on-charcoal">Schengen application review</Link></li></>}
            {productLinks.map((link) => (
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
          <h2 className="footer-heading text-sm font-semibold text-on-charcoal">Guides and support</h2>
          <ul className="mt-4 space-y-3">
            {resourceLinks.map(link => <li key={link.href}><Link href={link.href} className="text-sm text-on-charcoal-muted hover:text-on-charcoal">{link.href === "/blog" ? "Free Guides" : link.label}</Link></li>)}
          </ul>
        </div>

        <div className="col-span-full lg:col-span-1">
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
            {[...companyLinks, ...FOOTER_LEGAL_LINKS].map((link) => (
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
                className="text-sm text-on-charcoal-muted [overflow-wrap:anywhere] transition-colors hover:text-on-charcoal"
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
