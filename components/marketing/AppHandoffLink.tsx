import { LinkButton } from "@/components/ui/Button";
import { handoffUrl, type Handoff } from "@/lib/config/handoff";

export function AppHandoffLink({ suggestion, localReview, children, ...style }: {
  suggestion: Handoff;
  localReview: boolean;
  children: React.ReactNode;
  variant?: "accent" | "primary" | "secondary" | "outline";
  size?: "md" | "lg";
  className?: string;
}) {
  const href = handoffUrl(suggestion, { localReview });
  // A native anchor lets the existing marketing click handler add campaign context.
  return <LinkButton {...style} href={href} external data-v2-handoff={href}>{children}</LinkButton>;
}
