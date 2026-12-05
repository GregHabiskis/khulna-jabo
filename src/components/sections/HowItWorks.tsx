import { Card } from "@heroui/react";

import defaultCopy from "../../../content/site/howItWorks.json";

export default function HowItWorks({
  copy = defaultCopy,
}: { copy?: typeof defaultCopy } = {}) {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="border-t border-border/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="how-it-works-title"
              className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
            >
              {copy.heading}
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              {copy.description}
            </p>
          </div>
          <p className="text-sm font-medium text-muted sm:text-right">
            {copy.caption}
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {copy.steps.map((step) => (
            <Card
              key={step.number}
              className="h-full rounded-3xl border-border/80 bg-surface p-6 shadow-surface sm:p-7"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold tabular-nums text-accent-soft-foreground">
                {step.number}
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
