import settings from "../../content/site/settings.json";
import fares from "../../content/site/fares.json";
import { formatServiceHours } from "@/lib/ride-time";
import { displayPhone, fareError, fareKeys, phoneError } from "../lib/site-validation.mjs";

export function createSite(content = settings, prices = fares) {
  const tel = content.phone?.tel;
  const phoneIssue = phoneError(tel);
  if (phoneIssue) throw new Error(`Site settings phone: ${phoneIssue}`);
  const serviceHours = formatServiceHours(content.hours);
  if (!serviceHours) {
    throw new Error("Site settings: enter opening and closing times in 24-hour HH:MM format, with opening before closing.");
  }
  for (const key of fareKeys) {
    const issue = fareError(prices[key]);
    if (issue) throw new Error(`Site fares (${key}): ${issue}`);
  }
  return {
    ...content,
    url: "https://khulnajabo.netlify.app",
    fares: prices,
    phone: {
      display: displayPhone(tel),
      tel,
      call: `tel:${tel}`,
      whatsapp: `https://wa.me/${tel.slice(1)}`,
    },
    serviceHours,
  };
}

export const site = createSite();
export type Site = typeof site;
