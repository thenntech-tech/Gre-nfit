/**
 * Company details. Gre'nfit is a brand of Pangea International, so contact
 * details, figures and certifications are the parent company's.
 */
export const site = {
  name: "Gre'nfit",
  parent: "Pangea International",
  legalName: "Gre'nfit, a brand of Pangea International",
  tagline: "A small initiative towards the green world.",
  description:
    "Gre'nfit by Pangea International manufactures and exports custom printed non-woven bags, POS thermal paper rolls and sugarcane bagasse tableware from Rajkot, India to 50+ countries.",
  url: "https://www.grenfit.com", // TO CONFIRM: production domain
  contact: {
    email: "pangeainternational44@gmail.com" as string,
    phone: "+91 99098 55905" as string,
    whatsapp: "919909855905" as string,
    address: [
      "12th Floor, Office No. 1240 & 1241, R K World Tower",
      "150 Feet Ring Road, Near Shital Park",
      "Rajkot, Gujarat 360007, India",
    ] as string[],
    hours: "Monday to Saturday, 9:00 AM to 6:00 PM IST",
  },
  social: [
    { label: "LinkedIn", href: "https://linkedin.com/company/pangeainternational" },
    { label: "Facebook", href: "https://facebook.com/pangeainternational" },
    { label: "Instagram", href: "https://instagram.com/pangeainternational" },
    { label: "X", href: "https://twitter.com/pangeapackaging" },
  ] as { label: string; href: string }[],
} as const;

/** Company figures, as published by Pangea International. */
export const stats = {
  years: { value: "15+", label: "Years of excellence" },
  countries: { value: "50+", label: "Countries served globally" },
  bags: { value: "120M+", label: "Bags delivered" },
  quality: { value: "99.8%", label: "Quality rating" },
  productsExported: { value: "10M+", label: "Products exported" },
  clients: { value: "500+", label: "Business clients" },
} as const;

export const certifications = "ISO 9001, BPI and FDA food-contact certified";

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Non-woven bags", href: "/products/non-woven-bags" },
      { label: "POS thermal rolls", href: "/products/thermal-paper-rolls" },
      { label: "Sugarcane bagasse", href: "/products/bagasse-tableware" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Design your bag", href: "/#design-your-bag" },
  { label: "Contact", href: "/contact" },
] as const;

export function whatsappHref(text?: string) {
  if (!site.contact.whatsapp) return null;
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${site.contact.whatsapp}${q}`;
}
