import Link from "next/link";
import { ArrowRight, AudioLines, Files, Globe2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { DESTINATION_LINKS } from "@/lib/config/destination-offers";

const paths = [
  {
    label: "United States", service: "Interview Preparation and Document Checks", icon: AudioLines,
    href: DESTINATION_LINKS.us,
  },
  {
    label: "United Kingdom", service: "Visa Application Review", icon: Files,
    href: DESTINATION_LINKS.uk,
  },
  {
    label: "Schengen & Europe", service: "Visa Application Review", icon: Globe2,
    href: DESTINATION_LINKS.schengen,
  },
] as const;

export function DestinationPaths() {
  return (
    <section id="destination-paths" aria-labelledby="destination-heading" className="scroll-mt-24 border-b bg-sage-soft">
      <Container className="py-5">
        <h2 id="destination-heading" className="mb-2 text-sm font-semibold text-primary">Where are you applying?</h2>
        <div className="grid divide-y border-y border-primary/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {paths.map(({ label, service, href, icon: Icon }) => <Link key={href} href={href} className="group flex min-h-12 items-center gap-3 py-3 sm:px-4">
            <Icon size={18} aria-hidden="true" className="shrink-0 text-primary"/>
            <span><strong className="block text-primary">{label}</strong><span className="text-xs text-muted-foreground">{service}</span></span>
            <ArrowRight size={16} className="ml-auto shrink-0 text-primary" aria-hidden="true"/>
          </Link>)}
        </div>
      </Container>
    </section>
  );
}
