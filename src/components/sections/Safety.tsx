import { Card } from "@heroui/react";
import { HardHat, Share2, ShieldCheck } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Verified riders",
    body: "Every rider is ID-checked and licence-verified before their first trip with us.",
  },
  {
    icon: HardHat,
    title: "A helmet for you",
    body: "Ask for the spare helmet when you book. It comes with the ride at no extra cost.",
  },
  {
    icon: Share2,
    title: "Share your trip",
    body: "Send your pickup, destination and rider details to someone you trust before you set off.",
  },
];

export default function Safety() {
  return (
    <section
      id="safety"
      aria-labelledby="safety-title"
      className="border-t border-border/70 bg-surface-secondary/40"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <h2
            id="safety-title"
            className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
          >
            Your safety is the whole point.
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            A motorbike ride should feel simple and secure. These are the
            basics we hold every rider to.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <Card
                key={pillar.title}
                className="h-full rounded-3xl border-border/80 bg-surface p-6 shadow-surface sm:p-7"
              >
                <span className="flex size-11 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {pillar.body}
                </p>
              </Card>
            );
          })}
        </div>

        <p className="mt-6 text-sm leading-6 text-muted">
          Wearing a helmet is required for every passenger on every trip.
        </p>
      </div>
    </section>
  );
}
