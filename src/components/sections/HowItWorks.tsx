import { Card } from "@heroui/react";

const steps = [
  {
    number: "01",
    title: "Tell us the trip",
    body: "Add your name, phone number, pickup, destination and date. It takes less than a minute — no account needed.",
  },
  {
    number: "02",
    title: "A rider confirms",
    body: "A verified rider nearby calls you to confirm the pickup point and the time they will arrive.",
  },
  {
    number: "03",
    title: "Ride and pay cash",
    body: "Wear the helmet, hop on, and pay the fare in cash when you reach your destination.",
  },
];

export default function HowItWorks() {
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
              Three steps, then you&apos;re moving.
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              No app download. No account. Just a form or a phone call.
            </p>
          </div>
          <p className="text-sm font-medium text-muted sm:text-right">
            Most bookings take under a minute.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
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
