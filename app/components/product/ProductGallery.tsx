import type { Product } from "@/app/lib/sanity/queries";
import ResponsiveImage from "../ResponsiveImage";

function ProductGallery({ gallery, className = "" }: { gallery: NonNullable<Product["gallery"]>; className?: string }) {
  const { first, second, third } = gallery;

  return (
    <section
      aria-label="Gallery"
      className={`grid gap-5 md:grid-cols-[40fr_57fr] md:gap-x-4.5 lg:gap-7.5 ${className}`}
    >
      {first && (
        <div className="overflow-hidden rounded-lg">
          <ResponsiveImage
            image={first}
            sizes="(min-width: 1024px) 445px, (min-width: 768px) 40vw, 100vw"
            className="h-auto w-full"
          />
        </div>
      )}
      {second && (
        <div className="overflow-hidden rounded-lg md:row-start-2">
          <ResponsiveImage
            image={second}
            sizes="(min-width: 1024px) 445px, (min-width: 768px) 40vw, 100vw"
            className="h-auto w-full"
          />
        </div>
      )}
      {third && (
        // From tablet up the large image fills both rows next to the two small ones.
        <div className="relative overflow-hidden rounded-lg md:col-start-2 md:row-span-2 md:row-start-1">
          <ResponsiveImage
            image={third}
            sizes="(min-width: 1024px) 635px, (min-width: 768px) 57vw, 100vw"
            className="h-auto w-full object-cover md:absolute md:inset-0 md:h-full"
          />
        </div>
      )}
    </section>
  );
}

export default ProductGallery;
