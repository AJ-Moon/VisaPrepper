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
