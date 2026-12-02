import { AppHandoffLink } from "./AppHandoffLink";
import { RELEASE, SHOW_PREVIEW } from "@/lib/config/marketing-release";
import type { UsCategory } from "@/lib/config/handoff";

export function PreviewButton({ category, label = "Try a free interview preview" }: { category?: UsCategory; label?: string } = {}) {
  if (!SHOW_PREVIEW) return null;
  return (
    <AppHandoffLink suggestion={{ destination: "US", category, intent: "preview" }} localReview={RELEASE.localReview} variant="accent" size="lg">
      {label}
    </AppHandoffLink>
  );
}
