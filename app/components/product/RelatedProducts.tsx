import type { RelatedProduct } from "@/app/lib/sanity/queries";
import Button from "../Button";
import ResponsiveImage from "../ResponsiveImage";

function RelatedProducts({ products, className = "" }: { products: RelatedProduct[]; className?: string }) {
  return (
    <section className={`text-center ${className}`}>
      <h2 className="nx-h3">You may also like</h2>
      <ul className="mt-10 grid gap-14 md:mt-14 md:grid-cols-3 md:gap-3 lg:mt-16 lg:gap-7.5">
        {products.map((product) => (
          <li key={product.handle} className="flex flex-col items-center">
            <div className="w-full overflow-hidden rounded-lg bg-nx-neutral-100">
              {product.thumbnail && (
                <ResponsiveImage
                  image={product.thumbnail}
                  sizes="(min-width: 1024px) 350px, (min-width: 768px) 30vw, 100vw"
                  className="h-30 w-full object-cover md:h-79.5"
                />
              )}
            </div>
            <h3 className="nx-h5 mt-8 md:mt-10">{product.shortName ?? product.title}</h3>
            <Button variant="primary" href={`/${product.category}/${product.handle}`} className="mt-8" />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default RelatedProducts;
