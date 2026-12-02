import { CtaButton } from "@/components/layout/CtaButton";
import { AppHandoffLink } from "./AppHandoffLink";
import { RELEASE } from "@/lib/config/marketing-release";
import type { UsCategory } from "@/lib/config/handoff";

export function UsHandoffButton({ intent, category, label, variant = "accent", size = "lg" }: {
  intent: "documents" | "interview";
  category?: UsCategory;
  label: string;
  variant?: "accent" | "primary" | "secondary";
  size?: "md" | "lg";
}) {
  if (!RELEASE.localReview && !RELEASE.handoffV2) {
    return <CtaButton label={label} intent={intent === "documents" ? "free" : "paid"} variant={variant === "secondary" ? "primary" : variant} size={size} />;
  }
  return <AppHandoffLink suggestion={{ destination: "US", intent, category }} localReview={RELEASE.localReview} variant={variant} size={size}>{label}</AppHandoffLink>;
}
