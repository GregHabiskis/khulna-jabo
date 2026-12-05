import settings from "../../content/site/settings.json";
import fares from "../../content/site/fares.json";
import { formatServiceHours, serviceHours } from "@/lib/ride-time";

const { phone } = settings;
if (!/^\+[1-9]\d{7,14}$/.test(phone.tel)) {
  throw new Error("Site settings: use an international phone number, such as +8801911678797.");
}

export function createSite(content = settings, prices = fares) {
  const tel = /^\+[1-9]\d{7,14}$/.test(content.phone.tel) ? content.phone.tel : phone.tel;
  return {
    ...content,
    url: "https://khulnajabo.netlify.app",
    fares: prices,
    phone: {
      ...content.phone,
      tel,
      call: `tel:${tel}`,
      whatsapp: `https://wa.me/${tel.slice(1)}`,
    },
    serviceHours: formatServiceHours(content.hours) ?? serviceHours,
  };
}

export const site = createSite();
export type Site = typeof site;
