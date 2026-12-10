import Link from "next/link";
import { PreviewButton } from "./PreviewButton";
import { DESTINATION_OFFERS } from "@/lib/config/destination-offers";
import { SHOW_PREVIEW } from "@/lib/config/marketing-release";
import type { UsCategory } from "@/lib/config/handoff";

export const FREE_PREVIEW_DESCRIPTION = `Eligible accounts can try one free AI interview preview for a supported U.S. visa route. Answer ${DESTINATION_OFFERS.free.questions} spoken questions in about ${DESTINATION_OFFERS.free.minutes} minutes and get brief personalised feedback on your responses. A full paid interview typically lasts 10–15 minutes, with follow-ups based on your answers. Your detailed report follows the interview.`;

export function FreePreviewDetails({ category }: { category?: UsCategory }) {
  if (!SHOW_PREVIEW) return null;
  return <section id="free-interview-preview" className="scroll-mt-24 my-7 rounded-2xl border bg-sage-soft/60 p-5 sm:p-6">
    <h2 className="font-display text-2xl font-semibold text-primary">Try a free U.S. interview preview</h2>
    <p className="mt-3 max-w-3xl leading-relaxed">{FREE_PREVIEW_DESCRIPTION}</p>
    <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
      <li>Sign in and choose your actual U.S. visa category.</li>
      <li>Choose a practice language available for your route and answer out loud.</li>
      <li>Review the feedback and choose one answer to clarify before a full practice session.</li>
    </ol>
    <div className="mt-4 flex flex-wrap items-center gap-4">
      <PreviewButton category={category} label="Start free interview preview" />
      <Link href={category ? `/pricing?category=${category}` : "/pricing"} className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline">Compare full interview plans</Link>
    </div>
    <p className="mt-3 text-sm text-muted-foreground">The free U.S. Document Check is a separate allowance for eligible users.</p>
  </section>;
}
