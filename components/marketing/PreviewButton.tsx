import { LinkButton } from "@/components/ui/Button";
import { EXTERNAL_SIGNUP_URL } from "@/lib/config/site";
import { RELEASE, SHOW_PREVIEW } from "@/lib/config/marketing-release";

export function PreviewButton() {
  if (!SHOW_PREVIEW) return null;
  const href = RELEASE.preview && !RELEASE.localReview
    ? `${EXTERNAL_SIGNUP_URL}?intent=preview`
    : "/start?intent=preview";
  return <LinkButton href={href} variant="accent" size="lg">Try a free interview preview</LinkButton>;
}
