import { MapPin, Phone } from "lucide-react";
import { site as defaultSite, type Site } from "@/config/site";
import defaultCopy from "../../../content/site/coverage.json";

export default function Coverage({ copy = defaultCopy, site = defaultSite }: { copy?: typeof defaultCopy; site?: Site } = {}) {
  return (
    <section id="coverage" aria-labelledby="coverage-title" className="bg-paper text-light-ink">
      <div className="section-shell">
        <div>
          <h2 id="coverage-title" className="luxe-heading">{copy.heading}</h2>
          <p className="luxe-body mt-5 text-light-muted">{copy.unlistedHeading}{" "}
            <a href={site.phone.call} className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4"><Phone className="size-4" aria-hidden="true" />{site.phone.display}</a>
          </p>
        </div>
        <div className="mt-10">
          <ul className="grid grid-flow-row grid-cols-2 gap-x-5 lg:grid-flow-col lg:grid-cols-3 lg:grid-rows-5 lg:gap-x-10">
            {site.serviceAreas.map((area) => <li key={area} className="flex h-[52px] items-center gap-3 border-b border-chip-line text-[17px]"><MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />{area}</li>)}
          </ul>
          <p className="mt-7 text-[15px] leading-6 text-light-muted">{copy.caption}</p>
        </div>
      </div>
    </section>
  );
}
