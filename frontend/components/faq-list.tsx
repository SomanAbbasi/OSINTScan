import { faqSchema, type Faq } from "@/lib/structured-data";
import { JsonLd } from "./json-ld";

export function FaqList({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <section aria-labelledby="faq">
      <JsonLd data={faqSchema(faqs)} />
      <h2 id="faq">Frequently asked questions</h2>
      {faqs.map(({ question, answer }) => (
        <details key={question} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}
