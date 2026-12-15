import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { DisclaimerCallout } from "@/components/blog/DisclaimerCallout";
import { CtaButton } from "@/components/layout/CtaButton";
import { UsHandoffButton } from "@/components/marketing/UsHandoffButton";
import { RELEASE, SHOW_INTERNATIONAL } from "@/lib/config/marketing-release";
import { handoffUrl, type UsCategory } from "@/lib/config/handoff";
import { CTA_PRIMARY_LABEL, EXTERNAL_APP_URL } from "@/lib/config/site";
import { externalLinkRel } from "@/lib/seo/app-links";

const v2 = RELEASE.handoffV2 || RELEASE.localReview;

function ArticleAppCTA({ category, ...props }: React.ComponentProps<typeof CtaButton> & { category?: UsCategory }) {
  if (!v2) return <CtaButton {...props} />;
  return <UsHandoffButton category={category} intent={props.intent === "free" ? "documents" : "interview"} label={props.label ?? CTA_PRIMARY_LABEL} variant={props.variant} size={props.size} />;
}

// The UK/Schengen review pages and /pricing#international only exist when the international release is on
// (they 404 or lack the anchor otherwise), so articles show their link text unlinked until then.
const INTERNATIONAL_HREF = /^\/(?:uk|schengen)-visa-application-review(?:[/?#]|$)|^\/pricing#international$/;

function MdxLink({ href = "", children, category, ...rest }: React.ComponentPropsWithoutRef<"a"> & { category?: UsCategory }) {
  if (!SHOW_INTERNATIONAL && INTERNATIONAL_HREF.test(href)) return <>{children}</>;
  if (v2 && (href === EXTERNAL_APP_URL || href === `${EXTERNAL_APP_URL}/`) && typeof children === "string") {
    const intent = /document/i.test(children) ? "documents" : /interview practice/i.test(children) ? "interview" : null;
    if (intent) {
      const target = handoffUrl({ destination: "US", category, intent }, { localReview: RELEASE.localReview });
      return <a {...rest} href={target} rel={externalLinkRel(target)} data-v2-handoff={target}>{children}</a>;
    }
  }
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel={externalLinkRel(href)} {...rest}>
      {children}
    </a>
  );
}

const mdxComponents: MDXComponents = {
  table: ({ children, ...props }) => (
    <div className="my-6">
      <p className="mb-2 text-xs text-muted-foreground sm:hidden">Scroll horizontally to compare all columns.</p>
      <div role="region" aria-label="Comparison table" tabIndex={0} className="max-w-full overflow-x-auto rounded-xl border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal">
        <table {...props} className="w-full min-w-[36rem] border-collapse text-left text-sm leading-relaxed">{children}</table>
      </div>
    </div>
  ),
  th: ({ children, ...props }) => <th {...props} scope="col" className="border-b bg-marigold-soft px-4 py-3 align-top font-semibold text-foreground">{children}</th>,
  td: ({ children, ...props }) => <td {...props} className="border-b px-4 py-3 align-top">{children}</td>,
  Disclaimer: DisclaimerCallout,
};

export function getMdxComponents(category?: UsCategory): MDXComponents {
  return {
    ...mdxComponents,
    a: props => <MdxLink {...props} category={category} />,
    AppCTA: (props: React.ComponentProps<typeof CtaButton>) => <ArticleAppCTA {...props} category={category} />,
  };
}
