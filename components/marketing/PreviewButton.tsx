import { AppHandoffLink } from "./AppHandoffLink";
import { RELEASE, SHOW_PREVIEW } from "@/lib/config/marketing-release";
import type { UsCategory } from "@/lib/config/handoff";

export function PreviewButton({ category }: { category?: UsCategory } = {}) {
  if (!SHOW_PREVIEW) return null;
  return (
    <AppHandoffLink suggestion={{ destination: "US", category, intent: "preview" }} localReview={RELEASE.localReview} variant="accent" size="lg">
      Try a free interview preview
    </AppHandoffLink>
  );
}
