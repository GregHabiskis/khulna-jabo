import type { Template, TinaField } from "tinacms";

function fieldLabel(name: string) {
  const label = name.replace(/([a-z])([A-Z])/g, "$1 $2");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function text(name: string, label = fieldLabel(name)): TinaField {
  return { name, label, type: "string", required: true };
}

function texts(...names: string[]) {
  return names.map((name) => text(name));
}

function paragraph(name: string, description?: string): TinaField {
  return {
    ...text(name),
    type: "string",
    description,
    ui: { component: "textarea" },
  };
}

function group(name: string, fields: TinaField[], label = fieldLabel(name)): TinaField {
  return { name, label, type: "object", required: true, fields };
}

function repeat(
  name: string,
  fields: TinaField[],
  itemLabel: string,
  label = fieldLabel(name),
): TinaField {
  return {
    name, label, type: "object", list: true, required: true, fields,
    ui: { itemProps: (item) => ({ label: item?.[itemLabel] }) },
  };
}

function choice(name: string, options: string[]): TinaField {
  return { name, label: fieldLabel(name), type: "string", required: true, options };
}

const keepTokens = "Keep the {placeholders} shown in the existing text.";

function rideField(name: string, label: string, placeholder = true) {
  return group(name, texts("label", ...(placeholder ? ["placeholder"] : []), "requiredMessage", "invalidMessage"), label);
}

export const siteTemplates: Template[] = [
  {
    name: "settings", label: "Settings and SEO",
    fields: [
      ...texts("name", "tagline", "pageTitle", "skipLink"),
      paragraph("description"),
      group("phone", [text("display", "Display number"), text("tel", "International number (e.g. +8801911678797)")]),
      group("location", texts("city", "country", "label", "region")),
      group("hours", [
        text("opens", "Opening time (24-hour HH:MM)"),
        text("closes", "Closing time (24-hour HH:MM)"),
        text("separator", "Word between opening and closing times"),
      ]),
      { name: "serviceAreas", label: "Service areas", type: "string", list: true, required: true },
      group("fares", [
        text("currency"),
        ...["base", "perKm", "minimum"].map((name): TinaField => ({
          name, label: fieldLabel(name), type: "number", required: true,
        })),
        paragraph("note"),
      ]),
    ],
  },
  {
    name: "navbar", label: "Header and mobile menu",
    fields: [
      group("links", texts("howItWorks", "fares", "coverage", "safety", "faq")),
      ...texts("mainNavigationLabel", "mobileNavigationLabel", "callLabel", "bookLabel", "closeMenuLabel", "openMenuLabel", "whatsappLabel"),
    ],
  },
  {
    name: "hero", label: "Hero",
    fields: [
      ...texts("headingBefore", "headingEmphasis"),
      paragraph("description"),
      ...texts("bookLabel", "callLabel", "whatsappLabel", "areasCoveredLabel", "minimumFareLabel", "cashLabel", "dropOffLabel",
        "ridersLabel", "helmetLabel", "areaCountSuffix", "pickupLabel", "dropLabel", "exampleLabel", "exampleTripLabel", "tripSeparator",
        "baseFareLabel", "perKmPrefix", "perKmSuffix"),
    ],
  },
  {
    name: "howItWorks", label: "How it works",
    fields: [
      text("heading"), paragraph("description"), paragraph("caption"),
      repeat("steps", [...texts("number", "title"), paragraph("body")], "title"),
    ],
  },
  {
    name: "whyUs", label: "Why us",
    fields: [
      text("heading"), paragraph("description"),
      repeat("features", [
        choice("icon", ["zap", "wallet", "shieldCheck", "hardHat", "banknote", "phone"]),
        text("title"), paragraph("body"),
      ], "title"),
    ],
  },
  {
    name: "fares", label: "Fares table",
    fields: [
      text("heading"), paragraph("description"),
      ...texts("bookLabel", "tableLabel", "chargeHeading", "fareHeadingBefore", "fareHeadingAfter", "meaningHeading"),
      paragraph("caption"),
      repeat("rows", [choice("fareKey", ["base", "perKm", "minimum"]), text("label"), paragraph("note")], "label"),
    ],
  },
  {
    name: "coverage", label: "Coverage",
    fields: [
      text("heading"), paragraph("description"), text("unlistedHeading"), paragraph("unlistedDescription"),
      ...texts("areasHeading", "areaCountSuffix"), paragraph("caption"),
    ],
  },
  {
    name: "safety", label: "Safety",
    fields: [
      text("heading"), paragraph("description"), paragraph("caption"),
      repeat("pillars", [
        choice("icon", ["shieldCheck", "hardHat", "share"]), text("title"), paragraph("body"),
      ], "title"),
    ],
  },
  {
    name: "faq", label: "Frequently asked questions",
    fields: [
      text("heading"), paragraph("description"), ...texts("contactBefore", "contactAfter", "areaSeparator"),
      repeat("faqs", [text("question"), paragraph("answer", keepTokens)], "question", "Questions and answers"),
    ],
  },
  {
    name: "leadForm", label: "Booking form",
    fields: [
      text("heading"), paragraph("description"), paragraph("serviceHoursTemplate", keepTokens),
      ...texts("callLabel", "messageLabel", "whatsappLabel"), paragraph("paymentTemplate", keepTokens),
      ...texts("formHeading", "requiredNotice"),
      group("fields", [
        rideField("name", "Name"), rideField("phone", "Phone"), rideField("pickup", "Pickup"),
        rideField("destination", "Destination"), rideField("date", "Date", false),
        group("time", [...texts("label", "requiredMessage"), paragraph("invalidTemplate", keepTokens)]),
      ], "Field labels and validation"),
      group("dayparts", texts("morning", "noon", "afternoon", "evening")),
      ...texts("submitLabel", "submittingLabel"), paragraph("contactNotice"),
      text("errorHeading"), paragraph("errorTemplate", keepTokens),
      text("successHeading"), paragraph("successTemplate", keepTokens), paragraph("scheduleTemplate", keepTokens),
      text("nextStepHeading"), paragraph("nextStepDescription"), ...texts("sendWhatsappLabel", "resetLabel"),
      paragraph("whatsappTemplate", keepTokens),
    ],
  },
  {
    name: "footer", label: "Footer",
    fields: [
      group("links", texts("howItWorks", "whyUs", "fares", "coverage", "safety", "faq", "book")),
      paragraph("descriptionTemplate", keepTokens),
      ...texts("navigationLabel", "exploreHeading", "contactHeading", "whatsappLabel", "areasHeading"),
      paragraph("copyrightTemplate", keepTokens), paragraph("locationDescription"),
    ],
  },
];
