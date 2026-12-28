/** The words the voice guide of elo rules out, with the forms they take. Portuguese, as the product is. */
const BANNED: readonly (readonly [word: string, pattern: RegExp])[] = [
  ["experiência", /experiências?/],
  ["jornada", /jornadas?/],
  ["solução", /soluç(ão|ões)/],
  ["plataforma", /plataformas?/],
  ["otimizar", /op?timiz\p{L}*/u],
  ["gerir", /ger(ir|es|e|em|imos)(?!\p{L})|gestão/u],
  ["transformar", /transform\p{L}*/u],
  ["ecossistema", /ecossistemas?/],
  ["intuitivo", /intuitiv[oa]s?/],
  ["poderoso", /poderos[oa]s?/],
  ["completo", /complet[oa]s?/],
  ["robusto", /robust[oa]s?/],
  ["eficiência", /eficiências?|eficientes?/],
  ["produtividade", /produtividade/],
  ["workflow", /workflows?/],
  ["onboarding", /onboarding/],
];

export const LONGEST = 14;

export type Finding =
  | { rule: "word"; word: string }
  | { rule: "formal" }
  | { rule: "dash" }
  | { rule: "long"; words: number };

/** What the voice guide would send back. Empty when the sentence passes. */
export function review(sentence: string): Finding[] {
  const text = sentence.toLocaleLowerCase("pt-PT").normalize("NFC");
  const findings: Finding[] = [];
  for (const [word, pattern] of BANNED) {
    if (new RegExp(`(?<!\\p{L})(?:${pattern.source})(?!\\p{L})`, "u").test(text)) {
      findings.push({ rule: "word", word });
    }
  }
  if (/(?<!\p{L})(você|vocês|utilizador|utilizadores)(?!\p{L})/u.test(text)) findings.push({ rule: "formal" });
  if (/[\u2013\u2014]/.test(text)) findings.push({ rule: "dash" });
  const longest = Math.max(
    0,
    ...text.split(/[.!?]+/).map((part) => part.trim().split(/\s+/).filter(Boolean).length),
  );
  if (longest > LONGEST) findings.push({ rule: "long", words: longest });
  return findings;
}
