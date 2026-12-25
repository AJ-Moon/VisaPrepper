import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/ui/Logo";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { GoogleAdsTag } from "@/components/analytics/GoogleAdsTag";
import { figtree, fraunces } from "@/lib/fonts";
import { RELEASE, SHOW_SPANISH_CONTENT } from "@/lib/config/marketing-release";
import { SITE_URL } from "@/lib/config/site";
import { SPANISH_SIMULATOR } from "@/lib/seo/spanish";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Preparación para la visa americana | VisaPrepper", template: "%s | VisaPrepper" },
  ...(RELEASE.localReview ? { robots: { index: false, follow: false } } : {}),
};

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  if (!SHOW_SPANISH_CONTENT) notFound();
  return <html lang="es" className={`${figtree.variable} ${fraunces.variable} h-full antialiased`}>
    <body className="flex min-h-full flex-col bg-background text-foreground">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-4">Saltar al contenido</a>
      <header className="border-b bg-background">
        <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
          <Link href={SPANISH_SIMULATOR} aria-label="VisaPrepper, inicio"><Logo /></Link>
          <nav aria-label="Navegación" className="flex flex-wrap gap-4 text-sm font-semibold text-primary">
            <Link className="inline-flex min-h-11 items-center" href={SPANISH_SIMULATOR}>Simulador</Link>
            <Link className="inline-flex min-h-11 items-center" href={`${SPANISH_SIMULATOR}#guias`}>Guías</Link>
            <Link className="inline-flex min-h-11 items-center" href="/us-visa-mock-interview" lang="en">English</Link>
          </nav>
        </Container>
      </header>
      <main id="main-content" className="bookend-shell min-w-0 flex-1">{children}</main>
      <footer className="bg-charcoal-800 text-on-charcoal">
        <Container className="flex flex-wrap items-center justify-between gap-5 py-8">
          <Logo onCharcoal/>
          <nav aria-label="Información de VisaPrepper" className="flex flex-wrap gap-4 text-sm">
            <Link href="/about">Acerca de VisaPrepper</Link>
            <Link href="/privacy">Privacidad</Link>
            <Link href="/contact">Contacto</Link>
          </nav>
        </Container>
      </footer>
      <MetaPixel handoffV2={RELEASE.localReview || RELEASE.handoffV2} />
      <GoogleAdsTag />
    </body>
  </html>;
}
