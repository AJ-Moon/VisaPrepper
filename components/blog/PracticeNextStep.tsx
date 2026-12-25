import Link from "next/link";
import { Mic } from "lucide-react";

/**
 * Links a U.S. interview guide to the page that owns "US visa mock interview".
 * Shown only on guides whose body does not already link there, so every
 * supporting article passes its authority up to the product page once.
 */
export function PracticeNextStep() {
  return (
    <aside className="mt-10 flex gap-3 rounded-2xl border border-primary/15 bg-sage-soft px-5 py-5 text-base leading-relaxed text-foreground">
      <Mic className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
      <div>
        <p className="font-semibold text-primary">Practice your answers out loud</p>
        <p className="mt-1">
          Reading questions is not the same as answering them. A{" "}
          <Link href="/us-visa-mock-interview" className="font-medium text-primary underline underline-offset-4">
            US visa mock interview
          </Link>{" "}
          on video asks questions built from your own application, follows up on what you say and gives you a
          written report afterwards. It is independent practice, not an official interview.
        </p>
      </div>
    </aside>
  );
}
