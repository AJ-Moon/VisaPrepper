import { FreePreviewDetails } from "@/components/marketing/FreePreviewDetails";
import { interviewAlternates } from "@/lib/seo/spanish";
import { SHOW_INTERNATIONAL, US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BlogPostHeader } from "@/components/blog/BlogPostHeader";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { PracticeNextStep } from "@/components/blog/PracticeNextStep";
import { getMdxComponents } from "@/components/blog/mdx-components";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { CTASection } from "@/components/marketing/CTASection";
import { JsonLd, buildArticleJsonLd } from "@/lib/seo/json-ld";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/lib/content/posts";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_URL } from "@/lib/config/site";
import { US_CATEGORIES, type UsCategory } from "@/lib/config/handoff";

const previewGuides = new Set([
  "free-ai-visa-mock-interview-online",
  "mock-visa-interview-online",
  "how-to-practice-for-us-visa-interview",
  "us-visa-interview-preparation-checklist",
  "f1-visa-mock-interview-online-7-day-plan",
  "b1-b2-visa-mock-interview-scenarios",
]);

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const metadata = buildPageMetadata({
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.description,
    path: `/blog/${post.slug}`,
    languages: interviewAlternates(`/blog/${post.slug}`),
  });
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.publishDate,
      modifiedTime: post.updatedDate ?? post.publishDate,
      authors: [`${SITE_URL}/about`],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.tags);
  const bangladeshGuide = post.market === "bangladesh";
  const europe = slug === "schengen-visa-rejection-rate-pakistan-2025";
  // U.S. interview guides link up to the mock-interview page once. DS-160, UK and Schengen guides link to their own product pages in the text.
  const otherProduct = /ds-160|^uk-visa|^schengen/.test(slug);
  const linksToMockInterview = post.content.includes("](/us-visa-mock-interview");
  const showPracticeNextStep = !otherProduct && !linksToMockInterview;
  const category: UsCategory | undefined = slug === "spouse-visa-interview-questions-ir1-cr1"
    ? US_CATEGORIES["family-immigrant"]
    : (Object.entries(US_CATEGORIES) as [string, UsCategory][]).find(([prefix]) => slug.startsWith(`${prefix}-`))?.[1];

  return (
    <>
      <JsonLd
        data={buildArticleJsonLd({
          title: post.title,
          description: post.description,
          slug: post.slug,
          publishDate: post.publishDate,
          updatedDate: post.updatedDate,
          author: post.author,
        })}
      />

      <Container className="pt-8">
        <Breadcrumbs
          entries={[
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />
      </Container>

      <Container className="py-8 sm:py-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0">
            <BlogPostHeader post={post} />
            {previewGuides.has(slug) && <FreePreviewDetails category={category} />}
            {bangladeshGuide && <p className="mt-6 rounded-xl border border-border bg-sage-soft p-4 text-sm leading-relaxed">Applicants from Bangladesh can use supported U.S. routes. Enter Bangladesh as your actual nationality when you set up your application. U.S. interview practice supports {US_INTERVIEW_LANGUAGES}.</p>}

            <div className="prose-vp article-prose mt-8">
              <MDXRemote
                source={post.content}
                components={getMdxComponents(category)}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [rehypeSlug],
                  },
                }}
              />
            </div>

            {showPracticeNextStep && <PracticeNextStep />}

            {post.faq.length > 0 && (
              <div className="mt-12">
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Frequently asked questions
                </h2>
                <div className="mt-5">
                  <FAQAccordion items={post.faq} />
                </div>
              </div>
            )}
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents items={post.toc} />
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <RelatedPosts posts={related} />
          </div>
        )}
      </Container>

      <CTASection
        title={europe ? "Prepare your Schengen application." : slug.includes("214b") ? "A new interview deserves a better-prepared you." : "Ready to practice your own answers?"}
        description={europe
          ? SHOW_INTERNATIONAL
            ? "Explore what a review can check across your application and supporting documents, and confirm that your route is supported."
            : "Read the checklist to prepare your application and supporting documents."
          : "Eligible U.S. visa applicants worldwide can start with one free Document Check. Confirm your destination and use your actual applicant details in the app."}
        europe={europe}
        category={category}
      />
    </>
  );
}
