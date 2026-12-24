import type { FaqEntry } from "@/lib/site";

export function ServiceFaq({ items }: { items: readonly FaqEntry[] }) {
  return (
    <section className="service-faq" aria-labelledby="service-faq-title">
      <h2 id="service-faq-title" className="heading-h5 service-faq-title">
        Common questions
      </h2>
      <div className="service-faq-list">
        {items.map((item) => (
          <article key={item.question} className="service-faq-item">
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
