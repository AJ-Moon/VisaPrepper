import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { z } from "zod";
import { RELEASE, SHOW_PACKAGES, SHOW_PREVIEW, US_INTERVIEW_LANGUAGES } from "@/lib/config/marketing-release";

const BLOG_ROOT = path.join(process.cwd(), "content");

const frontmatterSchema = z.object({
  title: z.string(),
  seoTitle: z.string().optional(),
  slug: z.string(),
  description: z.string(),
  // Search-snippet text only (meta description + social cards). `description`
  // is rendered visibly on the post and blog cards, so it stays as written.
  seoDescription: z.string().optional(),
  publishDate: z.string(),
  updatedDate: z.string().optional(),
  author: z.string(),
  authorRole: z.string().optional(),
  primaryKeyword: z.string(),
  market: z.enum(["pakistan", "india", "bangladesh"]).optional(),
  tags: z.array(z.string()).optional().default([]),
  draft: z.boolean().optional().default(false),
  faq: z
    .array(z.object({ question: z.string(), answer: z.string() }))
    .optional()
    .default([]),
});

export type PostFrontmatter = z.infer<typeof frontmatterSchema>;

export type TocItem = { depth: number; value: string; id: string };

export type Post = PostFrontmatter & {
  content: string;
  toc: TocItem[];
  readingTimeMinutes: number;
};

function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const toc: TocItem[] = [];
  for (const rawLine of markdown.split("\n")) {
    const match = /^(#{2,3})\s+(.*)$/.exec(rawLine.trim());
    if (match) {
      const depth = match[1].length;
      const value = match[2].trim();
      toc.push({ depth, value, id: slugger.slug(value) });
    }
  }
  return toc;
}

function estimateReadingTime(markdown: string): number {
  const wordCount = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(wordCount / 200));
}

const languageList = /\b(?:English, (?:Urdu (?:and |or )Hindi|Hindi (?:and |or )Urdu)|Hindi, English and Urdu)\b/g;

function commercialCopy(text: string, slug: string) {
  let current = RELEASE.spanish ? text.replace(languageList, US_INTERVIEW_LANGUAGES) : text;
  if (RELEASE.localReview || RELEASE.handoffV2) {
    current = current.replace(/International applicants can choose “Another country”, then select their actual nationality in the app\./g,
      "Confirm your U.S. destination and enter your actual nationality in the app.")
      .replace(/Choose “Another country” when[^.]*\./g, "Confirm your U.S. destination and enter your actual nationality in the app.")
      .replace(/choose Another country, then select your actual nationality/g, "confirm your U.S. destination and enter your actual nationality");
    if (slug === "us-visa-interview-questions-bangladesh") {
      current = current.replace("can choose Another country, select Bangladesh as their nationality and use", "can enter Bangladesh as their nationality and use")
        .replace("can choose **Another country**, select **Bangladesh** as their actual nationality and choose", "can enter **Bangladesh** as their actual nationality and choose");
    }
  }
  if (slug === "best-ai-visa-interview-tools") {
    if (SHOW_PREVIEW) current = current.replace("One Document Check for eligible users and free preparation resources", "Free interview preview and one Document Check for eligible U.S. applicants");
    if (SHOW_PACKAGES) current = current.replace("$44 USD once: 6 interviews, 10 document checks, 90 days", "Essential $19.99: 2 interviews and 3 checks. Complete $44: 6 interviews and 10 checks. Both valid for 90 days.");
  }
  if (slug === "free-ai-visa-mock-interview-online" && SHOW_PREVIEW) {
    current = current.replace("- free visa interview guides; and", "- a free AI interview preview for eligible U.S. applicants;\n- free visa interview guides; and")
      .replace("Visa Prepper's free option includes one document check", "Eligible U.S. applicants can try the AI interviewer with a free preview. The free option also includes one document check");
  }
  if (SHOW_PREVIEW) {
    current = current.replace(/It does not include an AI interview\./g, "Eligible U.S. applicants can also try one short AI interview preview.")
      .replace(/; it does not include an AI interview/g, "; eligible U.S. applicants can also try a short AI interview preview");
  }
  return current;
}

const cachedPosts = new Map<string, Post[]>();

export function getAllPosts(language: "en" | "es" = "en"): Post[] {
  const cached = cachedPosts.get(language);
  if (cached) return cached;

  const blogDir = language === "es" ? path.join(BLOG_ROOT, "es", "blog") : path.join(BLOG_ROOT, "blog");
  const filenames = fs.readdirSync(blogDir).filter((name) => name.endsWith(".mdx"));

  const posts = filenames
    .map((filename) => {
      const raw = fs.readFileSync(path.join(blogDir, filename), "utf8");
      const { data, content: source } = matter(raw);
      const frontmatter = frontmatterSchema.parse(data);
      const content = language === "en" ? commercialCopy(source, frontmatter.slug) : source;
      return {
        ...frontmatter,
        faq: frontmatter.faq.map(item => ({ ...item, answer: commercialCopy(item.answer, frontmatter.slug) })),
        content,
        toc: extractToc(content),
        readingTimeMinutes: estimateReadingTime(content),
      };
    })
    .filter((post) => !post.draft)
    .sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1));

  cachedPosts.set(language, posts);
  return posts;
}

export function getAllPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, tags: string[], limit = 3): Post[] {
  const currentMarket = getPostBySlug(currentSlug)?.market;
  return getAllPosts()
    .filter((post) => post.slug !== currentSlug)
    .filter((post) => !currentMarket || !post.market || post.market === currentMarket)
    .filter((post) => post.tags.some((tag) => tags.includes(tag)))
    .sort((a, b) => b.tags.filter((tag) => tags.includes(tag)).length - a.tags.filter((tag) => tags.includes(tag)).length)
    .slice(0, limit);
}
