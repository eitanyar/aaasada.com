// Reads question/answer pairs out of a page's JSON-LD graph, so the visible FAQ
// and the FAQ markup come from the same text and cannot drift apart.
export interface FaqEntry {
  q: string;
  a: string;
}

interface SchemaQuestion {
  "@type"?: string;
  name: string;
  acceptedAnswer: { text: string };
}

export function schemaFaq(schema: unknown, onlyNames?: string[]): FaqEntry[] {
  const graph = (schema as { "@graph"?: unknown[] })["@graph"] ?? [schema];
  const page = graph.find((node) => (node as { "@type"?: string })["@type"] === "FAQPage") as
    | { mainEntity?: SchemaQuestion[] }
    | undefined;
  return (page?.mainEntity ?? [])
    .filter((item) => !onlyNames || onlyNames.includes(item.name))
    .map((item) => ({ q: item.name, a: item.acceptedAnswer.text }));
}
