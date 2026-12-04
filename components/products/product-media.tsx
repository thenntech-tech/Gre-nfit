import Image from "next/image";
import type { Drawing } from "@/content/products";
import { cn } from "@/lib/utils";
import { ProductDrawing, type DrawingTone } from "./drawings";

/** Shows the product photo when one is supplied, otherwise its technical drawing. */
export function ProductMedia({
  photo,
  drawing,
  alt,
  label,
  tone = "light",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority,
  className,
}: {
  photo?: string;
  drawing: Drawing;
  alt: string;
  label?: string;
  tone?: DrawingTone;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (photo) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={photo} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <ProductDrawing kind={drawing} label={label} tone={tone} title={alt} className="h-full w-full max-w-[22rem]" />
    </div>
  );
}
