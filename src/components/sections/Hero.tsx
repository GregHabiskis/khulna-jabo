import { buttonVariants, Card, Chip, Link } from "@heroui/react";
import {
  ArrowRight,
  HardHat,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { site as defaultSite, type Site } from "@/config/site";
import defaultCopy from "../../../content/site/hero.json";

export default function Hero({
  copy = defaultCopy,
  site = defaultSite,
}: { copy?: typeof defaultCopy; site?: Site } = {}) {
  const examplePickup = site.serviceAreas[0];
  const exampleDrop = site.serviceAreas[10];

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-32 h-[620px]"
        style={{
          background:
            "radial-gradient(52% 58% at 78% 42%, color-mix(in oklab, var(--accent) 14%, transparent), transparent 72%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-24">
        <div>
          <h1 className="max-w-2xl text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.1rem]">
            {copy.headingBefore}<span className="text-accent">{copy.headingEmphasis}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {copy.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#book"
              className={buttonVariants({
                size: "lg",
                className: "w-full font-medium sm:w-auto",
              })}
            >
              {site.labels.book}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={site.phone.call}
              className={buttonVariants({
                size: "lg",
                variant: "secondary",
                className: "w-full font-medium sm:w-auto",
              })}
            >
              <Phone className="size-4" aria-hidden="true" />
              {site.labels.call}
            </a>
          </div>

          <Link
            href={site.phone.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted no-underline hover:text-foreground hover:no-underline"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            {site.labels.whatsapp}
          </Link>

          <div className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-border/80 pt-6">
            <div>
              <p className="text-xl font-semibold tabular-nums">
                {site.serviceAreas.length}
              </p>
              <p className="mt-1 text-xs leading-5 text-muted">{copy.areasCoveredLabel}</p>
            </div>
            <div>
              <p className="text-xl font-semibold tabular-nums">
                {site.fares.currency}
                {site.fares.minimum}
              </p>
              <p className="mt-1 text-xs leading-5 text-muted">{copy.minimumFareLabel}</p>
            </div>
            <div>
              <p className="text-xl font-semibold">{copy.cashLabel}</p>
              <p className="mt-1 text-xs leading-5 text-muted">{copy.dropOffLabel}</p>
            </div>
          </div>
        </div>

        <Card className="mx-auto w-full max-w-[30rem] gap-0 overflow-hidden rounded-4xl border-border/80 bg-surface p-2.5 shadow-overlay lg:max-w-none">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl border border-border/70 bg-surface-secondary">
            <svg
              viewBox="0 0 480 384"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
              focusable="false"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <pattern
                  id="kj-grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="var(--border)"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                  />
                </pattern>
                <linearGradient id="kj-route" x1="0" y1="1" x2="1" y2="0">
                  <stop
                    offset="0%"
                    stopColor="var(--accent)"
                    stopOpacity="0.35"
                  />
                  <stop offset="100%" stopColor="var(--accent)" />
                </linearGradient>
              </defs>

              <rect width="480" height="384" fill="url(#kj-grid)" />

              <path
                d="M -30 286 C 80 272 112 186 212 176 S 338 134 520 104"
                fill="none"
                stroke="var(--surface-tertiary)"
                strokeWidth="34"
                strokeLinecap="round"
              />
              <path
                d="M 30 126 C 128 146 150 248 262 266 S 388 320 510 300"
                fill="none"
                stroke="var(--surface)"
                strokeWidth="22"
                strokeLinecap="round"
              />

              <rect
                x="284"
                y="210"
                width="62"
                height="46"
                rx="12"
                fill="var(--surface)"
                opacity="0.85"
              />
              <rect
                x="352"
                y="54"
                width="58"
                height="42"
                rx="12"
                fill="var(--surface)"
                opacity="0.75"
              />

              <path
                d="M 92 300 C 148 272 160 224 220 212 S 300 164 374 120"
                fill="none"
                stroke="url(#kj-route)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="2 10"
              />

              <circle
                cx="92"
                cy="300"
                r="12"
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.2"
                strokeWidth="2"
              />
              <circle cx="92" cy="300" r="5.5" fill="var(--accent)" />

              <g transform="translate(374 120)">
                <path
                  d="M0 0c-11.5 0-21 8.8-21 19.7C-21 34.4 0 54 0 54s21-19.6 21-34.3C21 8.8 11.5 0 0 0Z"
                  fill="var(--foreground)"
                />
                <circle cx="0" cy="19.5" r="7.5" fill="var(--surface)" />
              </g>
            </svg>

            <div className="absolute left-4 top-4">
              <Chip
                size="sm"
                variant="soft"
                color="success"
                className="border-success/20 bg-surface/95"
              >
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                <Chip.Label>{copy.ridersLabel}</Chip.Label>
              </Chip>
            </div>

            <div className="absolute bottom-4 right-4">
              <Chip
                size="sm"
                variant="soft"
                color="accent"
                className="border-accent/15 bg-surface/95"
              >
                <HardHat className="size-3.5" aria-hidden="true" />
                <Chip.Label>{copy.helmetLabel}</Chip.Label>
              </Chip>
            </div>
          </div>

          <div className="px-3 pb-3 pt-5 sm:px-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-success" aria-hidden="true" />
                <p className="text-sm font-medium">{copy.ridersLabel}</p>
              </div>
              <Chip size="sm" variant="secondary">
                {site.serviceAreas.length}{copy.areaCountSuffix}
              </Chip>
            </div>

            <div className="mt-4 rounded-2xl border border-border/70 bg-surface-secondary/60 p-4">
              <div className="flex gap-3">
                <div className="flex flex-col items-center pt-1.5">
                  <span className="size-2.5 rounded-full border-2 border-accent bg-surface" />
                  <span className="my-1 h-7 border-l border-dashed border-border" />
                  <MapPin className="size-3.5 text-foreground" aria-hidden="true" />
                </div>

                <div className="flex flex-1 justify-between gap-3">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted">{copy.pickupLabel}</p>
                      <p className="text-sm font-medium">{examplePickup}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">{copy.dropLabel}</p>
                      <p className="text-sm font-medium">{exampleDrop}</p>
                    </div>
                  </div>
                  <Chip size="sm" variant="soft" color="accent" className="self-start">
                    {copy.exampleLabel}
                  </Chip>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs text-muted">{copy.exampleTripLabel}</p>
                <p className="mt-1 text-sm font-medium">
                  {examplePickup}{copy.tripSeparator}{exampleDrop}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted">{copy.baseFareLabel}</p>
                <p className="mt-1 text-sm font-semibold tabular-nums">
                  {site.fares.currency}
                  {site.fares.base}{" "}
                  <span className="text-xs font-normal text-muted">
                    {copy.perKmPrefix}{site.fares.currency}
                    {site.fares.perKm}{copy.perKmSuffix}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
