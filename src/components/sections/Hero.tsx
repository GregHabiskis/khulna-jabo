import Image from "next/image";
import { HardHat, MapPin, MessageCircle } from "lucide-react";
import RoadTexture from "@/components/RoadTexture";
import { images } from "@/config/images";
import { site as defaultSite, type Site } from "@/config/site";
import defaultCopy from "../../../content/site/hero.json";
import styles from "./Hero.module.css";

export default function Hero({
  copy = defaultCopy,
  site = defaultSite,
}: { copy?: typeof defaultCopy; site?: Site } = {}) {
  const photo = images.hero;
  const stats = [
    [site.serviceAreas.length, copy.areasCoveredLabel],
    [`${site.fares.currency}${site.fares.minimum}`, copy.minimumFareLabel],
    [copy.cashLabel, copy.dropOffLabel],
    [copy.helmetValue, copy.helmetRideLabel],
  ];

  return (
    <section id="hero" className="luxe-dark relative isolate overflow-hidden bg-ink text-white">
      {photo && <><Image src={photo.src} alt={photo.alt} fill sizes="100vw" preload className="object-cover" /><div aria-hidden="true" className="absolute inset-0 bg-ink/75" /></>}
      <RoadTexture crop="hero" />
      <div className="relative z-10 mx-auto flex min-h-[clamp(520px,72vh,720px)] max-w-[1200px] flex-col px-5 pt-[clamp(40px,5vw,72px)] md:px-8">
        <div className="grid flex-1 items-center gap-12 pb-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <h1 className="max-w-[11ch] text-[clamp(2.75rem,6.2vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">{copy.headingBefore}{copy.headingEmphasis}</h1>
            <p className="mt-5 max-w-[46ch] text-lg leading-8 text-dark-muted">{copy.description}</p>
            <div className="mt-8 flex flex-col gap-3 lg:flex-row">
              <a href="#book" className="inline-flex h-[52px] items-center justify-center rounded-medium bg-primary px-6 font-semibold text-white transition-colors hover:bg-primary-on-ink">{site.labels.book}</a>
              <a href={site.phone.call} className="inline-flex h-[52px] items-center justify-center rounded-medium border border-dark-muted px-6 font-semibold text-white transition-colors hover:bg-plum">{copy.callLabel} {site.phone.display}</a>
            </div>
            <a href={site.phone.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-dark-ink hover:text-white"><MessageCircle className="size-4" aria-hidden="true" />{site.labels.whatsapp}</a>
          </div>
          <div className="relative mx-auto w-full max-w-[440px] self-center">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-20 rounded-full bg-[radial-gradient(ellipse,color-mix(in_srgb,var(--primary)_20%,transparent),transparent_70%)]" />
            <div className={styles.ticketShadow}>
              <div className={`${styles.ticket} relative bg-paper text-light-ink`}>
                <div className="px-6 pt-7 sm:px-9 sm:pt-9">
                  <span className="inline-flex rounded-full border border-chip-line bg-mist px-3 py-1 text-[15px] font-semibold text-light-muted">{copy.exampleTripLabel}</span>
                  <div className="mt-8 flex gap-4 pb-8">
                    <div className="flex w-6 flex-col items-center pt-1" aria-hidden="true">
                      <span className="size-4 shrink-0 rounded-full border-2 border-primary" />
                      <span className={`${styles.connector} my-2 h-10 border-l-2 border-dotted border-primary`} />
                      <span className={`${styles.dropNode} flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-white`}><MapPin className="size-3.5" /></span>
                    </div>
                    <div className="space-y-6">
                      <div><p className="text-sm text-light-muted">{copy.pickupLabel}</p><p className="text-[22px] font-semibold">{copy.examplePickup}</p></div>
                      <div><p className="text-sm text-light-muted">{copy.dropLabel}</p><p className="text-[22px] font-semibold">{copy.exampleDrop}</p></div>
                    </div>
                  </div>
                </div>
                <div className="mx-6 border-t border-dashed border-gold sm:mx-9" />
                <div className="flex h-[104px] flex-col justify-center gap-1.5 px-6 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-9">
                  <div><p className="text-sm text-light-muted">{copy.fareLabel}</p><p className="mt-1 whitespace-nowrap text-[24px] font-semibold tabular-nums">{site.fares.currency}{site.fares.base} {copy.perKmPrefix}{site.fares.currency}{site.fares.perKm}{copy.perKmSuffix}</p></div>
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-chip-line bg-mist px-3 py-2 text-[15px] font-semibold text-light-ink sm:self-auto"><HardHat className="size-4 shrink-0 text-primary" aria-hidden="true" />{copy.helmetLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <dl className="grid grid-cols-2 border-t border-dark-line lg:grid-cols-4">
          {stats.map(([value, label], index) => <div key={label} className={`flex flex-col py-5 ${index % 2 ? "border-l border-dark-line pl-5 sm:pl-8" : index === 2 ? "lg:border-l lg:border-dark-line lg:pl-8" : ""} ${index >= 2 ? "border-t border-dark-line lg:border-t-0" : ""}`}><dt className="order-2 text-[15px] text-dark-muted">{label}</dt><dd className="mb-1 text-[22px] font-semibold leading-tight text-white tabular-nums">{value}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
