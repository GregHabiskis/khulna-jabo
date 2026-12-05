import settings from "../../content/site/settings.json";
import { serviceHours } from "@/lib/ride-time";

const { phone } = settings;
if (!/^\+[1-9]\d{7,14}$/.test(phone.tel)) {
  throw new Error("Site settings: use an international phone number, such as +8801911678797.");
}

export const site = {
  ...settings,
  url: "https://khulna-jabo.netlify.app",
  phone: {
    ...phone,
    call: `tel:${phone.tel}`,
    whatsapp: `https://wa.me/${phone.tel.slice(1)}`,
  },
  serviceHours,
};

export type Site = typeof site;
