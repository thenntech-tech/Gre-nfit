import type { MetadataRoute } from "next";
import { categories, products, productHref } from "@/content/products";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/products", "/gallery", "/contact", ...categories.map((c) => `/products/${c.slug}`), ...products.map(productHref)];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
