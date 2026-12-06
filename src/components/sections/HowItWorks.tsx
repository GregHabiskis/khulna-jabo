import defaultCopy from "../../../content/site/howItWorks.json";

export default function HowItWorks({ copy = defaultCopy }: { copy?: typeof defaultCopy } = {}) {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="bg-mist text-light-ink">
      <div className="section-shell">
        <h2 id="how-it-works-title" className="luxe-heading">{copy.heading}</h2>
        <ol className="mt-12 grid gap-0 md:mt-16 md:grid-cols-3">
          {copy.steps.map((step) => (
            <li key={step.number} className="group relative grid grid-cols-[4rem_1fr] gap-x-5 pb-10 last:pb-0 md:block md:pb-0 md:pr-10">
              <span aria-hidden="true" className="text-[40px] font-light leading-none tabular-nums text-champagne md:text-[56px]">{step.number}</span>
              <div className="absolute left-8 top-13 h-full w-px -translate-x-1/2 bg-champagne group-last:hidden md:left-0 md:right-0 md:top-[4.75rem] md:h-px md:w-auto md:translate-x-0" aria-hidden="true" />
              <div className="md:mt-8 md:pt-7">
                <span className="absolute left-8 top-12 size-2 -translate-x-1/2 rounded-full bg-champagne md:left-0 md:top-[4.55rem] md:translate-x-0" aria-hidden="true" />
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="luxe-body mt-3 max-w-xs text-light-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
