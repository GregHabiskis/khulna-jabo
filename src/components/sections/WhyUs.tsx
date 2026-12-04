import { Card } from "@heroui/react";
import {
  Banknote,
  HardHat,
  Phone,
  ShieldCheck,
  Wallet,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast local pickup",
    body: "Riders already moving around Khulna, so you spend less time waiting by the road.",
  },
  {
    icon: Wallet,
    title: "Fares you can see",
    body: "A clear base fare, a per-kilometre rate and a minimum fare — confirmed before you set off.",
  },
  {
    icon: ShieldCheck,
    title: "Verified riders",
    body: "Every rider is ID-checked and licence-verified before they take a single trip.",
  },
  {
    icon: HardHat,
    title: "A helmet on every ride",
    body: "Ask for the spare helmet when you book. It comes with the ride, every time.",
  },
  {
    icon: Banknote,
    title: "Pay cash at drop-off",
    body: "Settle the fare with the rider when you arrive. No card or wallet needed.",
  },
  {
    icon: Phone,
    title: "Book without an app",
    body: "Use the form, call us, or send a WhatsApp message. There is nothing to download.",
  },
];

export default function WhyUs() {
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
            Built for the way Khulna moves.
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            The basics done properly — a rider nearby, a fare you know, and a
            helmet that comes with the ride.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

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
