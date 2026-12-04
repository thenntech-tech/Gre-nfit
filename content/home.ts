import type { CategorySlug, Drawing } from "./products";

export const heroSlides: {
  category: CategorySlug;
  tab: string;
  kicker: string;
  title: string;
  body: string;
  highlights: [string, string, string, string];
  notes: [{ title: string; body: string }, { title: string; body: string }];
  drawing: Drawing;
  photo: string;
}[] = [
  {
    category: "non-woven-bags",
    tab: "Non-woven bags",
    kicker: "100% recyclable and reusable carry bags",
    title: "Custom printed non-woven bags",
    body: "Heavy-duty D-cut, loop handle and W-cut bags for grocery stores, supermarkets and luxury retail, with high-precision multi-colour brand printing.",
    highlights: ["D-cut and loop handle", "Multi-colour printing", "40–120 GSM fabric", "Bulk export MOQ"],
    notes: [
      { title: "Reusable and durable", body: "Ultrasonically sealed edges" },
      { title: "Custom sizing", body: "Tailored to your brand" },
    ],
    drawing: "loop",
    photo: "/images/products/non-woven-bags.jpg",
  },
  {
    category: "thermal-paper-rolls",
    tab: "Thermal paper rolls",
    kicker: "BPA-free, high-sensitivity receipt rolls",
    title: "POS thermal paper rolls",
    body: "Pure white, lint-free thermal receipt rolls with precision slitting for supermarket checkouts, cash registers, card terminals and ATMs.",
    highlights: ["Crisp, dark printing", "BPA-free formula", "80 × 80 and 57 × 50 mm", "Jam-free dispensing"],
    notes: [
      { title: "High definition", body: "Dark, clear print output" },
      { title: "Lint-free slitting", body: "Protects thermal print heads" },
    ],
    drawing: "roll-80",
    photo: "/images/products/thermal-rolls-hero.jpg",
  },
  {
    category: "bagasse-tableware",
    tab: "Bagasse tableware",
    kicker: "Compostable sugarcane tableware",
    title: "Biodegradable bagasse products",
    body: "100% compostable clamshell meal boxes, compartment plates, bowls and trays made from natural sugarcane pulp. Microwave and freezer safe.",
    highlights: ["100% tree-free", "Microwave and freezer safe", "Oil and water resistant", "BPI and FDA certified"],
    notes: [
      { title: "Zero plastic", body: "Natural sugarcane fibre" },
      { title: "90-day compostable", body: "BPI certified commercial" },
    ],
    drawing: "tray",
    photo: "/images/products/bagasse-tableware.jpg",
  },
];

export const tickerItems = [
  "Non-woven shopping bags",
  "Sugarcane bagasse products",
  "POS thermal paper rolls",
  "Global exporter",
  "ISO certified quality",
  "Custom branding available",
  "100% eco-friendly solutions",
  "Fast delivery worldwide",
];

/** Countries we export to (from Pangea International's export list). */
export const markets: { name: string; region: string; code: string }[] = [
  { name: "Sri Lanka", region: "South Asia", code: "lk" },
  { name: "United States", region: "North America", code: "us" },
  { name: "Egypt", region: "North Africa", code: "eg" },
  { name: "Nepal", region: "South Asia", code: "np" },
  { name: "Israel", region: "Middle East", code: "il" },
  { name: "Spain", region: "Europe", code: "es" },
  { name: "Nigeria", region: "West Africa", code: "ng" },
  { name: "Oman", region: "Gulf", code: "om" },
  { name: "Saudi Arabia", region: "Gulf", code: "sa" },
  { name: "United Arab Emirates", region: "Gulf", code: "ae" },
  { name: "Germany", region: "Europe", code: "de" },
  { name: "United Kingdom", region: "Europe", code: "gb" },
];

export const aboutPoints = [
  "ISO 9001, BPI and FDA food-contact certified",
  "High-speed ultrasonic bag converting lines",
  "Containerised export to North America, Europe and the GCC",
  "Strict in-line factory quality control",
];

export const industries: {
  title: string;
  body: string;
  points: [string, string, string];
  product: string;
  icon: "cake" | "shirt" | "cart" | "pill" | "wrench" | "ticket";
}[] = [
  {
    title: "Bakery and cake shops",
    body: "Extra-wide bottom gussets hold pastry and cake boxes flat, so nothing tilts on the way home.",
    points: ["Extra-wide bottom gusset", "Loop handle support", "60–100 GSM fabric"],
    product: "3d-box-bags",
    icon: "cake",
  },
  {
    title: "Fashion and boutiques",
    body: "Matte or gloss laminated bags with soft loop handles and detailed multi-colour branding.",
    points: ["Matte or gloss lamination", "Soft-touch loop handles", "70–120 GSM fabric"],
    product: "laminated-gift-bags",
    icon: "shirt",
  },
  {
    title: "Supermarkets and grocery",
    body: "D-cut and W-cut bags that resist punctures and are comfortable to carry when full.",
    points: ["Reinforced D-cut and W-cut", "Puncture resistant", "Low unit cost in bulk"],
    product: "w-cut-grocery-bags",
    icon: "cart",
  },
  {
    title: "Pharmacy and healthcare",
    body: "Compact, hygienic bags sized for medicine strips, healthcare products and dispensaries.",
    points: ["Compact 8 × 10 and 10 × 12 in", "Hygienic ultrasonic seal", "40–60 GSM fabric"],
    product: "d-cut-carry-bags",
    icon: "pill",
  },
  {
    title: "Industrial and hardware",
    body: "Reinforced bags for metal hardware, electrical fittings and other dense goods up to 20 kg.",
    points: ["Carries 15–20 kg", "Reinforced ultrasonic seams", "80–120 GSM fabric"],
    product: "loop-handle-shopping-bags",
    icon: "wrench",
  },
  {
    title: "Events and trade shows",
    body: "Exhibition totes printed front and back with your logo and sponsor branding.",
    points: ["Full front and back print", "Long shoulder handles", "Seen across the venue"],
    product: "loop-handle-shopping-bags",
    icon: "ticket",
  },
];

/** Manufacturing facility in Rajkot (Pangea International). */
export const facility = {
  title: "Precision converting and clean manufacturing",
  intro:
    "Take a visual tour inside our Rajkot manufacturing plant, built for high-speed production of eco-friendly packaging.",
  unit: "Rajkot automated converting unit",
  unitDetail: "Ultrasonic non-woven bag lines, high-speed flexo printing, cleanroom manufacturing",
  videoId: "fCgXQn1lqXg",
  videoLength: "3:15",
  features: [
    { value: "50,000+ sq.ft", title: "Dust-free facility", body: "Controlled cleanroom environment compliant with US FDA and EU food-contact standards." },
    { value: "150+ bags/min", title: "High-speed converting", body: "Fully automated ultrasonic edge sealing, D-cut punching and loop handle attaching." },
    { value: "Flexo 6-colour", title: "Fine in-line printing", body: "High-definition registered printing with water-based, non-toxic inks." },
    { value: "100% inspected", title: "Zero-defect assurance", body: "Continuous tensile strength checks, batch tracking and a strict pre-shipment audit." },
  ],
};

/** Client reviews of Pangea International, the company behind Gre'nfit. */
export const testimonials: { quote: string; name: string; role: string; company: string; country: string }[] = [
  {
    quote: "Switching our 45-store chain to Pangea customized W-Cut bags reduced our annual carrier bag expenditure by 28% while improving brand recall. The ultrasonic sealing quality is superb.",
    name: "David Miller",
    role: "Head of Procurement",
    company: "GreenWay Organics",
    country: "United States",
  },
  {
    quote: "Pangea supplies all our POS thermal receipt rolls across 120 retail outlets in Spain. Zero printer jams, crisp dark barcode print, and flawless containerized shipping from India every single quarter.",
    name: "Carlos Santos",
    role: "Supply Chain Director",
    company: "Supermercados del Sol",
    country: "Spain",
  },
  {
    quote: "Exceptional quality on both loop-handle non-woven bags and sugarcane bagasse takeout containers. Their lead time and customer support during Ramadan rush was extraordinary.",
    name: "Ahmed Al-Mansoor",
    role: "Managing Partner",
    company: "Gulf Retail Distributors",
    country: "UAE",
  },
  {
    quote: "Our diners love the biodegradable sugarcane meal trays. Zero grease leakage, sturdy in the microwave, and aligns perfectly with our brand sustainability commitment.",
    name: "Priya Sharma",
    role: "Operations Head",
    company: "FreshBite Cloud Kitchens",
    country: "United Kingdom",
  },
  {
    quote: "Consistently reliable manufacturing partner. Every shipment arrives with complete factory inspection reports, certified BPA-free paper tests, and flawless container packing.",
    name: "Elena Rostova",
    role: "Logistics Manager",
    company: "EuroTrade Packaging GmbH",
    country: "Germany",
  },
  {
    quote: "The custom Pantone-matched loop handle bags elevated our luxury boutique store aesthetics. Ultrasonic edge trims and rich gold flexo printing are top class.",
    name: "Jean-Marc Dupont",
    role: "Boutique Operations Director",
    company: "Luxe Paris Retail",
    country: "France",
  },
];

export const clients: { name: string; logo: string }[] = [
  { name: "METRO Hypermarket", logo: "/images/clients/metro.png" },
  { name: "FreshChoice Supermarket", logo: "/images/clients/freshchoice.png" },
  { name: "Lulu Group International", logo: "/images/clients/lulu.png" },
  { name: "EcoEats Cloud Kitchens", logo: "/images/clients/ecoeats.png" },
  { name: "Carrefour Express", logo: "/images/clients/carrefour.png" },
  { name: "QuickPay POS Systems", logo: "/images/clients/quickpay.png" },
  { name: "BioDining Hospitality", logo: "/images/clients/biodining.png" },
  { name: "GlobalMart Wholesale", logo: "/images/clients/globalmart.png" },
];
