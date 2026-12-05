/**
 * Product catalogue: 3 product lines, 10 products.
 * Product names, terminology and specification ranges follow the reference
 * catalogue for these standard products. Descriptions are written for Gre'nfit.
 *
 * Photos: each product's `photo` is cut from the real product photos by
 * scripts/catalogue-crops.mjs. Remove `photo` to fall back to the technical drawing.
 */

export type Drawing =
  | "loop"
  | "dcut"
  | "box"
  | "wcut"
  | "laminated"
  | "roll-57"
  | "roll-80"
  | "tray"
  | "plate"
  | "clamshell";

export type CategorySlug = "non-woven-bags" | "thermal-paper-rolls" | "bagasse-tableware";

export type Product = {
  slug: string;
  category: CategorySlug;
  name: string;
  shortName: string;
  /** Specification shown as the card tag: a weight or size range, never a sales claim. */
  spec: string;
  /** Catalogue badge, as used by Pangea International. */
  badge: string;
  summary: string;
  features: [string, string, string];
  uses: string[];
  drawing: Drawing;
  photo?: string;
};

export type Category = {
  slug: CategorySlug;
  number: string;
  name: string;
  navLabel: string;
  /** Mid-sentence form, e.g. "See POS thermal rolls". */
  inSentence: string;
  heroLine: string;
  intro: [string, string];
  variants: string[];
  why: { title: string; body: string }[];
  table: { caption: string; head: string[]; rows: string[][] };
  cta: { title: string; body: string };
  drawing: Drawing;
  photo?: string;
};

export const products: Product[] = [
  {
    slug: "loop-handle-shopping-bags",
    badge: "Best seller",
    category: "non-woven-bags",
    name: "Custom loop handle shopping bags",
    shortName: "Loop handle bags",
    spec: "50–120 GSM",
    summary:
      "Soft loop handles stitched or sealed to a reinforced mouth, made for hypermarkets, department stores and boutiques that want a bag customers keep.",
    features: ["Reinforced soft loop handle", "Carries loads up to 15 kg", "Ultrasonic edge sealing"],
    uses: ["Hypermarkets", "Department stores", "Boutiques"],
    drawing: "loop",
    photo: "/images/products/catalogue/loop-handle-shopping-bags-v6.jpg",
  },
  {
    slug: "d-cut-carry-bags",
    badge: "Popular",
    category: "non-woven-bags",
    name: "Heavy-duty D-cut carry bags",
    shortName: "D-cut bags",
    spec: "40–100 GSM",
    summary:
      "The punched D-shaped handle keeps the bag flat, light and quick to print. A practical everyday replacement for plastic carriers.",
    features: ["Ergonomic D-punch handle", "Low-cost alternative to plastic", "Bottom and side gusset options"],
    uses: ["Fashion retail", "Pharmacies", "Trade events", "Grocery"],
    drawing: "dcut",
    photo: "/images/products/catalogue/d-cut-carry-bags-v6.jpg",
  },
  {
    slug: "3-compartment-meal-trays",
    badge: "Best seller",
    category: "bagasse-tableware",
    name: "3-compartment bagasse meal trays",
    shortName: "Meal trays",
    spec: "Heavy pulp",
    summary:
      "Sugarcane pulp trays with three divided compartments and a matching snug-fit lid, for catering, canteens and school lunches.",
    features: ["Three deep divided compartments", "Matching anti-leak lid available", "Oil and grease resistant up to 120 °C"],
    uses: ["Catering", "Canteens", "School lunches"],
    drawing: "tray",
    photo: "/images/products/catalogue/3-compartment-meal-trays-v6.jpg",
  },
  {
    slug: "thermal-rolls-57mm",
    badge: "High demand",
    category: "thermal-paper-rolls",
    name: "Compact thermal cash register rolls, 57 mm × 40 m",
    shortName: "57 mm thermal rolls",
    spec: "55 GSM",
    summary:
      "The standard 57 mm width for card swipe terminals, EDC machines and handheld mobile receipt printers.",
    features: ["Standard 57 mm EDC machine fit", "Dark, high-contrast barcode print", "BPA-free paper"],
    uses: ["Card terminals", "EDC machines", "Mobile printers"],
    drawing: "roll-57",
    photo: "/images/products/catalogue/thermal-rolls-57mm-v6.jpg",
  },
  {
    slug: "3d-box-bags",
    badge: "Premium",
    category: "non-woven-bags",
    name: "3D box bags with full gusset",
    shortName: "Box bags",
    spec: "70–120 GSM",
    summary:
      "Wide bottom and side gussets let the bag stand on its own and carry boxed goods level: cake boxes, takeaway and bulk grocery.",
    features: ["Self-standing 3D box construction", "Twin reinforced handles", "Sized for bakery and catering boxes"],
    uses: ["Bakeries", "Takeaway", "Bulk grocery"],
    drawing: "box",
    photo: "/images/products/catalogue/3d-box-bags-v6.jpg",
  },
  {
    slug: "bagasse-plates-bowls",
    badge: "Eco choice",
    category: "bagasse-tableware",
    name: "Biodegradable bagasse round plates & bowls",
    shortName: "Plates & bowls",
    spec: "7–12 inch",
    summary:
      "Heavyweight round plates and bowls moulded from sugarcane pulp, rigid enough for hot buffets, outdoor events and catering.",
    features: ["Rigid edge that does not bend", "Microwave and hot-food safe", "7, 9, 10 and 12 inch sizes"],
    uses: ["Buffets", "Events", "Catering"],
    drawing: "plate",
    photo: "/images/products/catalogue/bagasse-plates-bowls-v6.jpg",
  },
  {
    slug: "bagasse-clamshell-containers",
    badge: "Eco choice",
    category: "bagasse-tableware",
    name: "Compostable bagasse clamshell containers",
    shortName: "Clamshell boxes",
    spec: "−20 to 120 °C",
    summary:
      "Hinged burger and meal boxes in sugarcane pulp that hold up to oil, water and heat through delivery.",
    features: ["Bio-based and tree-free", "Microwave and freezer safe, −20 to 120 °C", "Leak-resistant locking hinge"],
    uses: ["Food delivery", "Takeaway", "Quick service"],
    drawing: "clamshell",
    photo: "/images/products/catalogue/bagasse-clamshell-containers-v6.jpg",
  },
  {
    slug: "w-cut-grocery-bags",
    badge: "High volume",
    category: "non-woven-bags",
    name: "W-cut non-woven grocery bags",
    shortName: "W-cut bags",
    spec: "35–70 GSM",
    summary:
      "Vest-style handles and wide side gussets for busy supermarket checkouts and fresh produce, at a price that works in bulk.",
    features: ["Vest-style W-cut handles", "Wide side gussets for volume", "Bulk replacement for single-use plastic"],
    uses: ["Supermarkets", "Fresh produce", "Grocery chains"],
    drawing: "wcut",
    photo: "/images/products/catalogue/w-cut-grocery-bags-v6.jpg",
  },
  {
    slug: "thermal-rolls-80mm",
    badge: "BPA free",
    category: "thermal-paper-rolls",
    name: "Premium POS thermal paper rolls, 80 mm × 80 m",
    shortName: "80 mm thermal rolls",
    spec: "55–65 GSM",
    summary:
      "Lint-free receipt rolls with a dense coating for dark, sharp print that is gentle on printer heads.",
    features: ["BPA- and BPS-free coated paper", "Crisp, high-contrast print", "Red warning stripe near the roll end"],
    uses: ["Supermarket checkouts", "Restaurants", "Retail chains"],
    drawing: "roll-80",
    photo: "/images/products/catalogue/thermal-rolls-80mm-v6.jpg",
  },
  {
    slug: "laminated-gift-bags",
    badge: "Luxury grade",
    category: "non-woven-bags",
    name: "Luxury laminated non-woven gift bags",
    shortName: "Laminated gift bags",
    spec: "90–140 GSM",
    summary:
      "Gloss or matte laminated fabric with stitched handles and full-colour photographic print, for boutiques, jewellers and promotions.",
    features: ["Full-colour photographic lamination", "Gloss or matte finish", "Reinforced stitched handles"],
    uses: ["Boutiques", "Jewellers", "Promotions"],
    drawing: "laminated",
    photo: "/images/products/catalogue/laminated-gift-bags-v6.jpg",
  },
];

export const categories: Category[] = [
  {
    slug: "non-woven-bags",
    number: "01",
    name: "Non-woven bags",
    navLabel: "Non-woven bags",
    inSentence: "non-woven bags",
    heroLine: "Reusable, recyclable carry bags in five styles, printed with your brand.",
    intro: [
      "Gre'nfit bags are made by Pangea International, a non-woven bag manufacturer in Rajkot, India, for hypermarkets, supermarkets, liquor stores and grocery stores worldwide. Each bag is cut, sealed and printed to the size, colour and fabric weight your business needs.",
      "Non-woven fabric is strong enough to be reused many times and can be recycled at the end of its life, which makes it a straightforward step away from single-use plastic carriers.",
    ],
    variants: ["D-cut bags", "U-cut bags", "Loop handle bags", "W-cut bags", "D-cut box bags"],
    why: [
      { title: "Durable", body: "Carries heavy grocery and retail loads without tearing." },
      { title: "Printed for your brand", body: "Full-colour printing puts your name on every bag that leaves the store." },
      { title: "Recyclable fabric", body: "100% recyclable non-woven fabric instead of single-use plastic." },
      { title: "Bulk orders", body: "Pricing for bulk runs, with order quantities that fit the size of your business." },
    ],
    table: {
      caption: "Non-woven bag types",
      head: ["Bag type", "Material", "You choose", "Best for"],
      rows: [
        ["D-cut bags", "Non-woven PP", "Size, colour, print", "Grocery stores, retail"],
        ["U-cut bags", "Non-woven PP", "Size, colour, print", "Apparel, gifts"],
        ["D-cut box bags", "Non-woven PP", "Size, colour, print", "Supermarkets, liquor"],
        ["Loop handle bags", "Non-woven PP", "Size, colour, print", "Premium retail, events"],
        ["Loop handle box bags", "Non-woven PP", "Size, colour, print", "Bulk shopping, hotels"],
        ["W-cut bags", "Non-woven PP", "Size, colour, print", "General purpose"],
      ],
    },
    cta: { title: "Order custom non-woven bags", body: "Ask for samples, pricing and printing options for your business." },
    drawing: "loop",
    photo: "/images/products/non-woven-bags.jpg",
  },
  {
    slug: "thermal-paper-rolls",
    number: "02",
    name: "POS thermal paper rolls",
    navLabel: "POS thermal rolls",
    inSentence: "POS thermal rolls",
    heroLine: "Receipt rolls for retail POS, banking, restaurants and ticketing.",
    intro: [
      "Gre'nfit thermal rolls are made for clear, fast printing at the counter: supermarket checkouts, restaurants, bank terminals and ticketing machines. A dense thermal coating gives sharp text and barcodes at high print speeds.",
      "BPA-free paper is available, and the rolls fit the major thermal printer brands, including Epson, Star, Bixolon and Zebra.",
    ],
    variants: ["Compact cash register rolls, 57 mm × 40 m", "Premium POS rolls, 80 mm × 80 m"],
    why: [
      { title: "Fits your printer", body: "Works with Epson, Star, Bixolon, Zebra and other major thermal printers." },
      { title: "Dense coating", body: "Crisp barcodes and text, even at high print speeds." },
      { title: "BPA-free paper", body: "BPA-free rolls are available for food and healthcare settings." },
      { title: "Bulk supply", body: "Wholesale pricing for distributors and large retail chains." },
    ],
    table: {
      caption: "Standard thermal roll sizes",
      head: ["Size", "Core", "Coating", "Common use"],
      rows: [
        ["57 × 40 mm", "12 mm", "Thermal, BPA-free available", "Mobile POS, small terminals"],
        ["57 × 50 mm", "12 mm", "Thermal", "Countertop retail POS"],
        ["79 × 80 mm", "12 mm", "High-density thermal", "Restaurants, hospitality"],
        ["80 × 80 mm", "12 mm", "High-density thermal", "Supermarkets, retail chains"],
        ["80 × 100 mm", "12 mm", "High-density thermal", "Banking, ticketing"],
        ["Custom sizes", "On request", "On request", "Special applications"],
      ],
    },
    cta: { title: "Need thermal rolls in bulk?", body: "Ask for wholesale pricing, custom sizes and export details." },
    drawing: "roll-80",
    photo: "/images/products/thermal-rolls.jpg",
  },
  {
    slug: "bagasse-tableware",
    number: "03",
    name: "Sugarcane bagasse tableware",
    navLabel: "Sugarcane bagasse",
    inSentence: "bagasse tableware",
    heroLine: "Compostable plates, bowls, trays and boxes made from sugarcane pulp.",
    intro: [
      "Bagasse is the fibre left over after sugarcane is crushed for juice. Gre'nfit moulds it into food-safe plates, bowls, trays and clamshell boxes for restaurants, cafés, caterers and delivery kitchens.",
      "The tableware handles heat, moisture and the microwave, so it replaces plastic and polystyrene without changing how kitchens work. It decomposes naturally within 90 days and leaves no harmful residue.",
    ],
    variants: ["Round and square plates", "Bowls and containers", "Clamshell boxes", "Trays and platters", "Cups and lids", "Cutlery sets"],
    why: [
      { title: "Compostable in 90 days", body: "Decomposes naturally without toxic residue. Certified compostable." },
      { title: "Heat and moisture resistant", body: "Holds hot, cold and wet food without warping or leaking." },
      { title: "Food safe and hygienic", body: "FDA-compliant, with no chemicals or odour. Safe with oily and greasy food." },
      { title: "Made from a by-product", body: "Uses sugarcane fibre that would otherwise be agricultural waste." },
    ],
    table: {
      caption: "Bagasse product range",
      head: ["Product", "Sizes", "Features", "Best for"],
      rows: [
        ["Round plates", "6, 9, 10, 12 inch", "Microwave safe, compostable", "Restaurants, events"],
        ["Square plates", "6, 9, 10 inch", "Sturdy, leak-proof", "Catering, buffets"],
        ["Bowls", "350–1200 ml", "Takes a lid, oil resistant", "Soups, salads, rice"],
        ["Clamshell boxes", "Small, medium, large", "Hinged lid, stackable", "Takeaway, delivery"],
        ["Cups", "4–16 oz", "Hot and cold, with lids", "Cafés, beverage stalls"],
        ["Cutlery sets", "Standard", "Biodegradable, sturdy", "All food service"],
      ],
    },
    cta: { title: "Switch your kitchen to bagasse", body: "Order samples or bulk quantities for your food business." },
    drawing: "tray",
    photo: "/images/products/bagasse-tableware.jpg",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (category: string, slug: string) =>
  products.find((p) => p.category === category && p.slug === slug);
export const productsIn = (category: CategorySlug) => products.filter((p) => p.category === category);
export const productHref = (p: Product) => `/products/${p.category}/${p.slug}`;
