import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Container } from "@/components/layout/Container";
import { SpanishPreview } from "@/components/marketing/SpanishPreview";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { getAllPosts } from "@/lib/content/posts";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildArticleJsonLd, buildBreadcrumbJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { interviewAlternates, SPANISH_RELATED, SPANISH_SIMULATOR } from "@/lib/seo/spanish";
import { SHOW_SPANISH_CONTENT } from "@/lib/config/marketing-release";

type Props = { params: Promise<{ slug: string }> };
const articlePath = (slug: string) => `/es/blog/${slug}`;

export function generateStaticParams() {
  return SHOW_SPANISH_CONTENT ? getAllPosts("es").map(({ slug }) => ({ slug })) : [];
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getAllPosts("es").find(item => item.slug === slug);
  if (!SHOW_SPANISH_CONTENT || !post) notFound();
  const path = articlePath(slug);
  const metadata = buildPageMetadata({ title: post.seoTitle ?? post.title, description: post.seoDescription ?? post.description, path, languages: interviewAlternates(path) });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: post.publishDate, ...(post.updatedDate ? { modifiedTime: post.updatedDate } : {}) } };
}

export default async function SpanishArticle({ params }: Props) {
  const { slug } = await params;
  const post = getAllPosts("es").find(item => item.slug === slug);
  if (!SHOW_SPANISH_CONTENT || !post) notFound();

  const related = (SPANISH_RELATED[slug] ?? []).flatMap(item => getAllPosts("es").find(({ slug }) => slug === item) ?? []);
  const path = articlePath(slug);
  const category = slug === "preguntas-entrevista-visa-b1-b2" || slug === "entrevista-visa-americana-mexico" ? "B1B2" : slug === "preguntas-entrevista-visa-f1" ? "F1" : undefined;

  return <Container className="py-10 sm:py-14">
    <JsonLd data={buildArticleJsonLd({ ...post, path, language: "es" })}/>
    <JsonLd data={buildBreadcrumbJsonLd([{ name: "Simulador", path: SPANISH_SIMULATOR }, { name: post.title, path }])}/>
    <nav aria-label="Ruta de navegación" className="mb-6 text-sm"><Link href={SPANISH_SIMULATOR} className="text-primary underline">Simulador y guías</Link></nav>
    <article className="mx-auto max-w-3xl">
      <header className="rounded-2xl border bg-sage-soft/50 p-6 sm:p-9">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
        <p className="mt-4 text-sm text-muted-foreground">Por el equipo editorial de VisaPrepper</p>
      </header>
      <div className="prose-vp mt-8">
        <MDXRemote source={post.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
          components={{ table: props => <div className="mb-6 overflow-auto" role="region" aria-label="Tabla de revisión" tabIndex={0}><table className="min-w-[32rem] border [&_td]:p-3 [&_th]:bg-sage-soft [&_th]:p-3" {...props} /></div> }} />
      </div>
      {post.faq.length > 0 && <div className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-foreground">Preguntas frecuentes</h2>
        <div className="mt-5"><FAQAccordion items={post.faq} /></div>
      </div>}
      {related.length > 0 && <nav aria-labelledby="guias-relacionadas" className="mt-12">
        <h2 id="guias-relacionadas" className="font-display text-2xl font-semibold text-foreground">Guías relacionadas</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {related.map(item => <li key={item.slug} className="rounded-2xl border bg-surface p-5">
            <Link href={articlePath(item.slug)} className="font-semibold text-primary underline-offset-4 hover:underline">{item.title}</Link>
          </li>)}
        </ul>
      </nav>}
      <div className="mt-8"><SpanishPreview category={category} /></div>
      <p className="mt-6 text-sm text-muted-foreground">VisaPrepper es un servicio independiente de preparación. El simulacro no constituye asesoría legal ni garantiza el resultado de la entrevista consular.</p>
    </article>
  </Container>;
}
