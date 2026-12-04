export const site = {
  name: "Khulna Jabo",
  tagline: "Motorbike taxi rides across Khulna.",
  description:
    "Book a motorbike taxi anywhere in Khulna. Verified riders, a helmet on every ride, clear fares, and cash payment at drop-off.",
  url: "https://khulna-jabo.netlify.app",
  phone: {
    display: "+880 1911-678797",
    tel: "+8801911678797",
    call: "tel:+8801911678797",
    whatsapp: "https://wa.me/8801911678797",
  },
  location: {
    city: "Khulna",
    country: "Bangladesh",
    label: "Khulna, Bangladesh",
  },
  serviceAreas: [
    "Sonadanga",
    "Khalishpur",
    "Daulatpur",
    "Boyra",
    "Gollamari",
    "Shiromoni",
    "Nirala",
    "Shibbari More",
    "Royal Mor",
    "Zero Point",
    "KUET",
    "Khulna University",
    "Rupsha",
    "Fulbari Gate",
  ],
  fares: {
    currency: "৳",
    base: 25,
    perKm: 12,
    minimum: 30,
    note: "Sample launch fares. Your rider confirms the exact fare before pickup.",
  },
} as const;

export type Site = typeof site;
