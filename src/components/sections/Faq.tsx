import { site as defaultSite, type Site } from "@/config/site";
import { faqAnswer } from "@/lib/faq-copy";
import defaultCopy from "../../../content/site/faq.json";
import styles from "./Faq.module.css";

export default function Faq({ copy = defaultCopy, site = defaultSite }: { copy?: typeof defaultCopy; site?: Site } = {}) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-mist text-light-ink">
      <div className="section-shell grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <h2 id="faq-title" className="luxe-heading">{copy.heading}</h2>
          <p className="mt-6 text-light-muted">{copy.contactBefore}<a href={site.phone.call} className="inline-flex min-h-11 items-center font-semibold text-light-ink underline underline-offset-4">{site.phone.display}</a>{copy.contactAfter}</p>
        </div>
        <div className="border-t border-chip-line">
          {copy.faqs.map((faq, index) => <details key={faq.question} open={index === 0 || undefined} className={`${styles.details} group border-b border-chip-line`}>
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden"><span>{faq.question}</span><span className="text-2xl font-light group-open:hidden" aria-hidden="true">+</span><span className="hidden text-2xl font-light group-open:inline" aria-hidden="true">−</span></summary>
            <p className="luxe-body max-w-xl pb-6 text-light-muted">{faqAnswer(faq.answer, site.serviceAreas, copy.areaSeparator)}</p>
          </details>)}
        </div>
      </div>
    </section>
  );
}
