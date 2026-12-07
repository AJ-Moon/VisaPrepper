import Link from "next/link";
import type { Post } from "@/lib/content/posts";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export function BlogPostHeader({ post }: { post: Post }) {
  return (
    <header className="article-header brand-hero rounded-3xl border border-primary/10 p-5 sm:p-8">
      <h1 className="font-display text-3xl font-semibold leading-tight text-primary sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{post.description}</p>
      <div className="mt-5 flex flex-wrap border-t border-primary/15 pt-4 items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <span>
          By <Link href="/about" className="font-medium text-foreground underline decoration-primary/30 underline-offset-4 hover:decoration-primary">{post.author}</Link>
          {post.authorRole ? `, ${post.authorRole}` : ""}
        </span>
        <span aria-hidden="true">&middot;</span>
        <span>Published {formatDate(post.publishDate)}</span>
        {post.updatedDate && (
          <>
            <span aria-hidden="true">&middot;</span>
            <span>Updated {formatDate(post.updatedDate)}</span>
          </>
        )}
        <span aria-hidden="true">&middot;</span>
        <span>{post.readingTimeMinutes} min read</span>
      </div>
    </header>
  );
}
