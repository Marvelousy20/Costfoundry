import { faq } from "@/content/faq";
import { Section } from "@/components/ui/section";

export function Faq() {
  return (
    <Section index="07" kicker="Questions" tone="limestone" title="Before you send a file.">
      <div className="max-w-4xl">
        {faq.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
