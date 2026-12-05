import { Link } from "@heroui/react";
import { MapPin, MessageCircle, Motorbike, Phone } from "lucide-react";
import { site as defaultSite, type Site } from "@/config/site";
import defaultCopy from "../../../content/site/footer.json";

export default function Footer({
  copy = defaultCopy,
  site = defaultSite,
}: { copy?: typeof defaultCopy; site?: Site } = {}) {
  const footerLinks = [
    { label: site.labels.howItWorks, href: "#how-it-works" },
    { label: site.labels.whyUs, href: "#why-us" },
    { label: site.labels.fares, href: "#fares" },
    { label: site.labels.coverage, href: "#coverage" },
    { label: site.labels.safety, href: "#safety" },
    { label: site.labels.faq, href: "#faq" },
    { label: site.labels.book, href: "#book" },
  ];

  return (
    <footer className="border-t border-border/80 bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          <div>
            <a
              href="#main"
              className="inline-flex items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span className="flex size-9 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-[var(--raised-shadow)]">
                <Motorbike className="size-5" aria-hidden="true" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight">
                {site.name}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              {copy.descriptionTemplate.replaceAll("{tagline}", () => site.tagline)}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4" aria-hidden="true" />
              {site.location.label}
            </p>
          </div>

          <nav aria-label={copy.navigationLabel}>
            <h2 className="text-sm font-semibold">{copy.exploreHeading}</h2>
            <ul className="mt-4 grid gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-sm text-sm text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold">{copy.contactHeading}</h2>
            <ul className="mt-4 grid gap-3">
              <li>
                <Link
                  href={site.phone.call}
                  className="inline-flex items-center gap-2 text-sm text-muted no-underline hover:text-foreground hover:no-underline"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {site.phone.display}
                </Link>
              </li>
              <li>
                <Link
                  href={site.phone.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted no-underline hover:text-foreground hover:no-underline"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  {site.labels.whatsapp}
                </Link>
              </li>
            </ul>

            <h2 className="mt-6 text-sm font-semibold">{copy.areasHeading}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              {site.serviceAreas.join(" · ")}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/70 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {copy.copyrightTemplate.replaceAll("{siteName}", () => site.name)}
          </p>
          <p>{copy.locationDescription}</p>
        </div>
      </div>
    </footer>
  );
}
