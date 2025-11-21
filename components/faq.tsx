type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  items: FAQItem[];
};

export function FAQSection({ items }: FAQSectionProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.question}
          className="rounded-3xl border border-white/10 bg-surface/60 p-6 hover:border-accent-blue/50"
        >
          <h3 className="font-display text-lg text-white">{item.question}</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{item.answer}</p>
        </div>
      ))}
    </div>
  );
}
