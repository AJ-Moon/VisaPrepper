import Link from "next/link";
import { PreviewButton } from "./PreviewButton";
import { RELEASE, SHOW_PREVIEW } from "@/lib/config/marketing-release";
import { DESTINATION_OFFERS } from "@/lib/config/destination-offers";
import type { UsCategory } from "@/lib/config/handoff";
import { SPANISH_SIMULATOR } from "@/lib/seo/spanish";

export function SpanishPreview({ category, landing = false }: { category?: UsCategory; landing?: boolean }) {
  const available = SHOW_PREVIEW && RELEASE.spanish;
  return <section className="rounded-2xl border bg-sage-soft p-5 sm:p-7">
    <h2 className="font-display text-2xl font-semibold text-primary">{available ? "Prueba de entrevista gratuita en español" : "Prepara tus respuestas en voz alta"}</h2>
    <p className="mt-3 max-w-2xl leading-relaxed">
      {available
        ? `Si tu cuenta cumple los requisitos, puedes hacer una prueba gratis de ${DESTINATION_OFFERS.free.questions} preguntas habladas. Dura aproximadamente ${DESTINATION_OFFERS.free.minutes} minutos e incluye comentarios breves sobre tus respuestas. En los planes de pago, cada simulacro completo suele durar entre 10 y 15 minutos, con preguntas de seguimiento según tus respuestas. Después recibes un informe detallado.`
        : "Empieza con los ejercicios de esta guía y confirma en la aplicación qué opciones están habilitadas para tu categoría."}
    </p>
    <p className="mt-2 text-sm">El idioma de práctica se elige en la aplicación cuando está disponible. La interfaz de la aplicación está en inglés.</p>
    <div className="mt-4">
      {available ? <PreviewButton category={category} label="Prueba gratis el simulador" />
        : <Link href={landing ? "#guias" : SPANISH_SIMULATOR} className="inline-flex min-h-11 items-center font-semibold text-primary underline">Ver cómo practicar</Link>}
    </div>
  </section>;
}
