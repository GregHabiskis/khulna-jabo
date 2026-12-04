import { Card, Chip, Link } from "@heroui/react";
import { MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";

export default function Coverage() {
  return (
    <section
      id="coverage"
      aria-labelledby="coverage-title"
      className="border-t border-border/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <h2
              id="coverage-title"
              className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
            >
              Riders across Khulna.
            </h2>
            <p className="mt-3 max-w-md text-base leading-7 text-muted">
              From Sonadanga to Shiromoni, our riders cover the places people
              actually go. If your stop is near one of these areas, we can
              usually reach you.
            </p>

            <Card className="mt-7 gap-0 rounded-3xl border-border/80 bg-surface p-5 shadow-surface">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Not on the list?</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    Call us with your pickup point. If a rider is nearby, we
                    will arrange the trip.
                  </p>
                  <Link
                    href={site.phone.call}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-medium no-underline hover:no-underline"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    {site.phone.display}
                  </Link>
                </div>
              </div>
            </Card>
          </div>

          <Card className="gap-0 rounded-3xl border-border/80 bg-surface p-6 shadow-surface sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">Service areas</h3>
              <Chip size="sm" variant="soft" color="accent">
                {site.serviceAreas.length} areas
              </Chip>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {site.serviceAreas.map((area) => (
                <li key={area}>
                  <Chip
                    size="lg"
                    variant="soft"
                    color="default"
                    className="rounded-full text-[13px]"
                  >
                    <MapPin className="size-3.5 text-muted" aria-hidden="true" />
                    <Chip.Label>{area}</Chip.Label>
                  </Chip>
                </li>
              ))}
            </ul>

            <p className="mt-6 border-t border-border/70 pt-5 text-xs leading-5 text-muted">
              Pickup and drop-off points are confirmed by phone before the ride
              starts.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
