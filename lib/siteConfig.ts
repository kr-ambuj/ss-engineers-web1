export const siteConfig = {
  name: "SS Engineers",
  legalName: "SS Engineers",
  tagline: "Believe in Building Dreams",
  description:
    "SS Engineers delivers turnkey planning and construction across India — offices, data centres, warehouses, interiors, MEP, façades, and design-build projects.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ssengineers.co",
  locale: "en_IN",
  contact: {
    addressLine1: "1st Floor, Plot No 7377/40",
    addressLine2: "In Front of Pillar No 102, Dwarka Expressway",
    area: "Rajendra Park",
    city: "Gurgaon",
    state: "Haryana",
    postalCode: "122001",
    country: "India",
    phones: ["+91-9899289388", "+91-9891011154"],
    emails: ["INFO@SSENGINEERS.CO", "SSENGINEERS002@gmail.com"],
    whatsapp: "919899289388",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/ss-engineers",
  },
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export function getFullAddress(): string {
  const c = siteConfig.contact;
  return `${c.addressLine1}, ${c.addressLine2}, ${c.area}, ${c.city} ${c.postalCode}, ${c.country}`;
}

export function getGoogleMapsEmbedUrl(): string {
  const q = encodeURIComponent(
    "Plot 7377/40, Dwarka Expressway, Rajendra Park, Gurgaon 122001, India"
  );
  return `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
}
