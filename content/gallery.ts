/**
 * Gallery photographs. `shape` sets the tile proportions in the gallery:
 * panorama 21:9, landscape 4:3, square 1:1, portrait 2:3.
 * `fit: "contain"` shows a studio photo whole on a white tile; `cover` fills the tile.
 */
export type GalleryCategory = "bags" | "thermal" | "bagasse";
export type GalleryFilter = "all" | GalleryCategory;

export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory | "range";
  shape: "panorama" | "landscape" | "square" | "portrait";
  fit: "cover" | "contain";
};

export const galleryFilters: { id: GalleryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bags", label: "Non-woven bags" },
  { id: "thermal", label: "Thermal rolls" },
  { id: "bagasse", label: "Bagasse tableware" },
];

export const categoryLabel: Record<GalleryItem["category"], string> = {
  bags: "Non-woven bags",
  thermal: "Thermal rolls",
  bagasse: "Bagasse tableware",
  range: "Full range",
};

export const gallery: GalleryItem[] = [
  {
    src: "/images/factory-hero.jpg",
    alt: "Green, navy and sage non-woven bags displayed on a stone plinth in a showroom",
    title: "Showroom collection",
    caption: "W-cut, D-cut, loop handle and tote styles in our core colours.",
    category: "bags",
    shape: "panorama",
    fit: "cover",
  },
  {
    src: "/images/products/non-woven-bags.jpg",
    alt: "Black, orange and green loop handle non-woven shopping bags",
    title: "Loop handle shopping bags",
    caption: "Stitched handles, gusseted bodies and custom screen printing.",
    category: "bags",
    shape: "square",
    fit: "contain",
  },
  {
    src: "/images/gallery/tableware-collection.jpg",
    alt: "Sugarcane bagasse plates, clamshell, compartment tray, bowls and cups",
    title: "Sugarcane bagasse tableware",
    caption: "Plates, trays, clamshells, bowls and cups moulded from sugarcane pulp.",
    category: "bagasse",
    shape: "landscape",
    fit: "cover",
  },
  {
    src: "/images/factory-showcase.jpg",
    alt: "Non-woven bags, bagasse containers and thermal rolls together",
    title: "The full Gre'nfit range",
    caption: "Bags, food packaging and receipt rolls from one supplier.",
    category: "range",
    shape: "portrait",
    fit: "contain",
  },
  {
    src: "/images/products/thermal-rolls.jpg",
    alt: "Stacks of white thermal paper rolls in several widths",
    title: "POS thermal paper rolls",
    caption: "57 mm and 80 mm rolls for card machines and receipt printers.",
    category: "thermal",
    shape: "square",
    fit: "contain",
  },
  {
    src: "/images/gallery/roll-cores-detail.jpg",
    alt: "Close-up of three thermal rolls lying on their sides showing the cores",
    title: "Tight, even winding",
    caption: "Clean edges and firm cores that feed smoothly.",
    category: "thermal",
    shape: "square",
    fit: "cover",
  },
  {
    src: "/images/gallery/showroom-bags-detail.jpg",
    alt: "Green D-cut bag, navy loop handle bag and sage tote bag",
    title: "D-cut, loop handle and tote",
    caption: "Matte fabric in 40 to 120 GSM, cut and sealed to order.",
    category: "bags",
    shape: "square",
    fit: "cover",
  },
];
