import { HardHat, Share2, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";
import RoadTexture from "@/components/RoadTexture";
import { images } from "@/config/images";
import defaultCopy from "../../../content/site/safety.json";

const icons = new Map([["shieldCheck", ShieldCheck], ["hardHat", HardHat], ["share", Share2]]);

export default function Safety({ copy = defaultCopy }: { copy?: typeof defaultCopy } = {}) {
  const image = images.safety;
  return (
    <section id="safety" aria-labelledby="safety-title" className="relative isolate overflow-hidden bg-ink text-dark-ink">
      <RoadTexture crop="safety" />
      <div className="section-shell relative z-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-baseline md:justify-between md:gap-10">
          <h2 id="safety-title" className="luxe-heading">{copy.heading}</h2>
          <p className="luxe-body max-w-sm text-dark-muted">{copy.description}</p>
        </div>
        {image && <div className="relative mt-10 overflow-hidden rounded-[24px]">
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 1200px) 100vw, 1136px" loading="lazy" className="h-auto max-h-[440px] w-full object-cover" />
        </div>}
        <ul className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {copy.pillars.map((pillar, index) => {
            const Icon = index === 3 && pillar.icon === "shieldCheck" ? Zap : icons.get(pillar.icon) ?? ShieldCheck;
            return <li key={pillar.title} className="border-t border-white/[.14] pt-6">
              <Icon className="size-6 text-champagne" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-semibold">{pillar.title}</h3>
              <p className="luxe-body mt-3 text-dark-muted">{pillar.body}</p>
            </li>;
          })}
        </ul>
      </div>
    </section>
  );
}
