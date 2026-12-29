// Product copy rule: no em dashes, ever. Authored strings in this
// codebase simply do not contain any; this helper is for text that
// arrives from elsewhere (AI model output, or battlecard/analysis
// rows stored before the rule) so it is cleaned before a user sees
// it. An em dash becomes a comma, with the punctuation around it
// tidied up.
export function stripEmDashes(text: string): string {
  return text
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/^,\s*/, "")
    .replace(/,\s*([.!?;:])/g, "$1")
    .replace(/,\s*,/g, ",")
    .replace(/\s+,/g, ",")
    .trim();
}
