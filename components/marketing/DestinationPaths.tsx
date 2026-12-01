import Link from "next/link";
import { ArrowRight, AudioLines, Files, Globe2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";

const paths = [
  {
    label: "United States", service: "Practice your interview", icon: AudioLines,
    detail: "Rehearse a full AI interview, hear adaptive follow-ups and get detailed coaching.",
    href: DESTINATION_LINKS.us,
  },
  {
    label: "United Kingdom", service: "Review your application", icon: Files,
    detail: "See how a review compares your application form and supporting documents.",
    href: DESTINATION_LINKS.uk,
  },
  {
    label: "Schengen & Europe", service: "Check the details together", icon: Globe2,
    detail: "Explore short-stay reviews and separate national routes for France, Germany and Italy.",
    href: DESTINATION_LINKS.schengen,
  },
] as const;

export function DestinationPaths() {
  return (
    <section id="destinations" aria-labelledby="destination-heading" className="scroll-mt-24 border-b bg-sage-soft">
      <Container className="py-10 sm:py-14">
        <h2 id="destination-heading" className="font-display text-3xl font-semibold text-primary sm:text-4xl">Where are you applying?</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
          {paths.map(({ label, service, detail, href, icon: Icon }, index) => (
            <Link key={label} href={href} className={`group relative flex min-w-0 flex-col gap-3 rounded-2xl border p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:p-6 ${index === 0 ? "border-primary bg-primary text-primary-foreground shadow-md hover:bg-primary-hover" : "border-primary/15 bg-surface hover:border-primary/70"}`}>
              <div className="flex items-center justify-between gap-3">
                <span className={`inline-flex items-center gap-2 text-sm font-bold ${index === 0 ? "text-marigold" : "text-primary"}`}>
                  <Icon className="size-5 shrink-0" aria-hidden="true" />{label}
                </span>
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </div>
              <p className="font-display text-xl font-semibold">{service}</p>
              <p className={`text-sm leading-relaxed ${index === 0 ? "text-primary-foreground/90" : "text-muted-foreground"}`}>{detail}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
