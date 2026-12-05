import { Card } from "@heroui/react";
import {
  Banknote,
  HardHat,
  Phone,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";

import defaultCopy from "../../../content/site/whyUs.json";

const icons = new Map([
  ["zap", Zap],
  ["wallet", Wallet],
  ["shieldCheck", ShieldCheck],
  ["hardHat", HardHat],
  ["banknote", Banknote],
  ["phone", Phone],
]);

export default function WhyUs({
  copy = defaultCopy,
}: { copy?: typeof defaultCopy } = {}) {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-title"
      className="border-t border-border/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2
            id="why-us-title"
            className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            {copy.description}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {copy.features.map((feature) => {
            const Icon = icons.get(feature.icon) ?? Zap;

            return (
              <Card
                key={feature.title}
                className="h-full rounded-3xl border-border/80 bg-surface p-6 shadow-surface transition-colors hover:border-accent/30"
              >
                <span className="flex size-11 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {feature.body}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
