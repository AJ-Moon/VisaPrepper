import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpanishPreview } from "@/components/marketing/SpanishPreview";
import { getAllPosts } from "@/lib/content/posts";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { interviewAlternates, SPANISH_SIMULATOR } from "@/lib/seo/spanish";

const PAGE = {
  title: "Simulador de entrevista de visa americana",
  description: "Prepara tu entrevista de visa americana en voz alta. Explora ejercicios en español para B1/B2 y F-1 y aprende cómo funciona la práctica con IA.",
  path: SPANISH_SIMULATOR,
};
export const metadata = buildPageMetadata({ ...PAGE, languages: interviewAlternates(SPANISH_SIMULATOR) });

export default function SpanishSimulator() {
  return <>
    <JsonLd data={buildWebPageJsonLd({ type: "CollectionPage", path: PAGE.path, name: PAGE.title, description: PAGE.description, language: "es" })} />
    <section className="border-b bg-sage-soft/40">
      <Container className="py-14 sm:py-20">
        <SectionHeading titleAs="h1" title="Simulador de entrevista de visa americana" eyebrow="Preparación para Estados Unidos" description="Ensaya cómo explicar tu viaje, tus estudios o tus planes con tus propios datos. Practica preguntas de seguimiento y descubre qué respuesta necesita más detalle." />
        <div className="mt-7 max-w-3xl"><SpanishPreview landing /></div>
      </Container>
    </section>
    <Container className="py-12 sm:py-16">
      <section className="max-w-3xl space-y-5 leading-relaxed">
        <h2 className="font-display text-3xl font-semibold">Cómo aprovechar una práctica de entrevista</h2>
        <p>Elige la categoría que corresponde a tu solicitud. Para B1/B2, prueba una respuesta sobre fechas, propósito y quién paga. Para F‑1, explica por qué elegiste el programa y cómo cubrirás los gastos. VisaPrepper también contempla preparación para H‑1B, H‑4, J‑1 y rutas familiares compatibles, según la disponibilidad en la aplicación.</p>
        <p>Ensaya en voz alta, escucha el seguimiento y revisa si tu respuesta coincide con tus documentos. Por ejemplo, si dices que una beca cubrirá tus gastos, precisa qué conceptos cubre. Los detalles deben salir de tu situación real.</p>
        <p>Consulta los <a className="underline" href="https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html">requisitos oficiales de visitante</a> o la <a className="underline" href="https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html">guía de visas de estudiante</a> y sigue las instrucciones de tu consulado sobre el idioma de la cita.</p>
      </section>
      <section id="guias" className="mt-10 scroll-mt-8 border-t pt-8">
        <h2 className="font-display text-3xl font-semibold">Guías en español</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {getAllPosts("es").map(post => <li key={post.slug} className="rounded-2xl border bg-surface p-5">
            <Link href={`/es/blog/${post.slug}`} className="font-semibold text-primary underline-offset-4 hover:underline">{post.title}</Link>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
          </li>)}
        </ul>
      </section>
      <p className="mt-8 max-w-3xl text-sm text-muted-foreground">VisaPrepper es un servicio independiente de preparación. La práctica no constituye asesoría legal ni garantiza la aprobación de una visa. La decisión corresponde al funcionario consular.</p>
    </Container>
  </>;
}
