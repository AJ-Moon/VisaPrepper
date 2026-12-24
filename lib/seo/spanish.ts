import { SHOW_SPANISH_CONTENT } from "@/lib/config/marketing-release";
import { SITE_URL } from "@/lib/config/site";

export const SPANISH_SIMULATOR = "/es/simulador-entrevista-visa-americana";

// Only pair pages whose content serves the same primary purpose.
const equivalents = [
  ["/us-visa-mock-interview", SPANISH_SIMULATOR],
  ["/blog/b1-b2-visa-interview-questions", "/es/blog/preguntas-entrevista-visa-b1-b2"],
  ["/blog/f1-visa-interview-questions-and-answers", "/es/blog/preguntas-entrevista-visa-f1"],
  ["/blog/214b-visa-refusal-guide", "/es/blog/visa-americana-negada-214b"],
] as const;

export function interviewAlternates(path: string) {
  const pair = SHOW_SPANISH_CONTENT ? equivalents.find(paths => paths.some(item => item === path)) : undefined;
  return pair ? { en: SITE_URL + pair[0], es: SITE_URL + pair[1] } : undefined;
}

/** Next guides to read, chosen by topic, so every Spanish guide is linked from several others. */
export const SPANISH_RELATED: Record<string, readonly string[]> = {
  "como-preparar-entrevista-visa-americana": ["preguntas-entrevista-visa-b1-b2", "practicar-entrevista-visa-con-ia", "entrevista-visa-americana-mexico"],
  "documentos-visa-americana": ["errores-formulario-ds-160", "como-preparar-entrevista-visa-americana", "entrevista-visa-americana-mexico"],
  "entrevista-visa-americana-mexico": ["documentos-visa-americana", "preguntas-entrevista-visa-b1-b2", "errores-formulario-ds-160"],
  "errores-formulario-ds-160": ["documentos-visa-americana", "como-preparar-entrevista-visa-americana", "visa-americana-negada-214b"],
  "practicar-entrevista-visa-con-ia": ["preguntas-entrevista-visa-b1-b2", "preguntas-entrevista-visa-f1", "como-preparar-entrevista-visa-americana"],
  "preguntas-entrevista-visa-b1-b2": ["practicar-entrevista-visa-con-ia", "documentos-visa-americana", "visa-americana-negada-214b"],
  "preguntas-entrevista-visa-f1": ["practicar-entrevista-visa-con-ia", "visa-americana-negada-214b", "como-preparar-entrevista-visa-americana"],
  "visa-americana-negada-214b": ["preguntas-entrevista-visa-b1-b2", "preguntas-entrevista-visa-f1", "errores-formulario-ds-160"],
};
