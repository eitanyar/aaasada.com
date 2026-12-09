import type { FaqEntry } from "../lib/faq";

// Renders FAQ entries with the site's accordion styling.
export default function FaqItems({ items }: { items: FaqEntry[] }) {
  return (
    <>
      {items.map((item) => (
        <details key={item.q} className="faq-item">
          <summary className="faq-summary">{item.q}</summary>
          <div className="faq-content">{item.a}</div>
        </details>
      ))}
    </>
  );
}
