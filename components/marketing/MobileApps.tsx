import Image from "next/image";
import { Apple, ArrowUpRight, Smartphone } from "lucide-react";
import { EXTERNAL_APP_URL } from "@/lib/config/site";
import { Container } from "@/components/layout/Container";
import { DepthCard, ScrollReveal } from "@/components/marketing/ScrollEffects";

export function MobileApps() {
  return (
    <section id="mobile-apps" data-help-clearance className="scroll-mt-24 overflow-hidden bg-sage-soft/60">
      <Container className="grid items-center gap-10 py-14 sm:py-16 md:grid-cols-[1.1fr_0.9fr]">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary">Your preparation, on your phone</p>
          <h2 className="mt-3 max-w-lg font-display text-3xl font-semibold leading-tight sm:text-4xl">Prepare on your phone.</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">Open VisaPrepper in your mobile browser to pick up where you left off.</p>
          <div className="mt-7 grid max-w-lg gap-3 sm:grid-cols-2">
            {[
              { platform: "Android", icon: Smartphone },
              { platform: "iPhone", icon: Apple },
            ].map(({ platform, icon: Icon }) => (
              <a key={platform} href={EXTERNAL_APP_URL} rel="nofollow" aria-label={`Open VisaPrepper on ${platform}`} className="group flex min-w-0 items-center gap-3 rounded-2xl border border-primary/15 bg-white p-5 hover:border-primary/50">
                <Icon className="size-7 shrink-0 text-primary" aria-hidden="true" />
                <span className="flex-1">
                  <span className="block font-semibold">{platform}</span>
                  <span className="block text-sm text-muted-foreground">Open web app</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-primary" aria-hidden="true" />
              </a>
            ))}
          </div>
        </ScrollReveal>
        <DepthCard className="mx-auto w-full max-w-sm">
          <div className="relative rounded-[2rem] border border-primary/20 bg-primary p-3 shadow-2xl shadow-primary/20">
            <Image src="/images/brand/visaprepper.jpg" alt="Visa Prepper — Practice today. Travel tomorrow." width={1254} height={1254} loading="eager" fetchPriority="low" sizes="(max-width: 768px) 85vw, 360px" className="h-auto w-full rounded-[1.4rem]" />
            <div className="relative mx-2 -mt-5 flex items-center justify-between rounded-xl border border-white/20 bg-background px-5 py-4 shadow-lg" style={{ transform: "translateZ(28px)" }}>
              <div><p className="text-sm font-semibold">Made for your next step.</p><p className="mt-1 text-xs text-muted-foreground">Use VisaPrepper in your browser</p></div>
              <Smartphone className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            </div>
          </div>
        </DepthCard>
      </Container>
    </section>
  );
}
