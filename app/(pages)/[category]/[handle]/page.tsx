import type { Metadata } from "next";
import { notFound } from "next/navigation";
import About from "@/app/components/About";
import ResponsiveImage from "@/app/components/ResponsiveImage";
import ShopProducts from "@/app/components/ShopProducts";
import AddToCart from "@/app/components/product/AddToCart";
import GoBack from "@/app/components/product/GoBack";
import ProductGallery from "@/app/components/product/ProductGallery";
import RelatedProducts from "@/app/components/product/RelatedProducts";
import { getProduct, getProductPaths } from "@/app/lib/sanity/queries";
import { formatMoney } from "@/app/lib/shopify/money";
import { getProductByHandle } from "@/app/lib/shopify/products";

type ProductPageProps = {
  params: Promise<{ category: string; handle: string }>;
};

export async function generateStaticParams() {
  return getProductPaths();
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { category, handle } = await params;
  const product = await getProduct(handle);
  if (!product || product.category !== category) return {};

  return {
    title: product.title,
    description: product.description ?? undefined,
  };
}

async function page({ params }: ProductPageProps) {
  const { category, handle } = await params;

  // Content comes from Sanity; price, stock and the variant to add to the cart come from Shopify.
  const [product, shopifyProduct] = await Promise.all([getProduct(handle), getProductByHandle(handle)]);

  if (!product || product.category !== category) {
    notFound();
  }

  const variant = shopifyProduct?.variants.nodes[0];

  return (
    <div className="w-full h-auto">
      <div className="nx-container">
        <GoBack fallbackHref={`/${category}`} className="mt-4 mb-6 md:mt-8 lg:mt-20 lg:mb-14" />

        <section className="flex flex-col gap-8 md:flex-row md:items-center md:gap-17 lg:gap-31">
          {product.image && (
            <div className="overflow-hidden rounded-lg bg-nx-neutral-100 md:w-2/5 md:shrink-0 lg:w-135">
              <ResponsiveImage
                image={product.image}
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 40vw, 100vw"
                className="h-auto w-full"
                preload
              />
            </div>
          )}
          <div className="flex flex-col items-start">
            {product.isNew && <p className="nx-overline mb-6 text-primary md:mb-4">New product</p>}
            <h1 className="nx-h2">{product.title}</h1>
            {product.description && (
              <p className="mt-6 text-nx-neutral-black/50 md:mt-8">{product.description}</p>
            )}
            {variant ? (
              <>
                <p className="nx-h6 mt-6 md:mt-8">{formatMoney(variant.price)}</p>
                <div className="mt-8 lg:mt-12">
                  <AddToCart
                    variantId={variant.id}
                    productName={product.title}
                    availableForSale={variant.availableForSale}
                  />
                </div>
              </>
            ) : (
              <p className="mt-6 font-bold md:mt-8">Currently unavailable</p>
            )}
          </div>
        </section>

        <section className="mt-22 grid gap-22 md:mt-30 md:gap-30 lg:mt-40 lg:grid-cols-[minmax(0,635px)_350px] lg:justify-between lg:gap-8">
          {product.features && (
            <div>
              <h2 className="nx-h3">Features</h2>
              <div className="mt-6 flex flex-col gap-6 text-nx-neutral-black/50 md:mt-8">
                {product.features.split(/\n\s*\n/).map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}
          {product.includes && product.includes.length > 0 && (
            <div className="grid content-start gap-6 md:grid-cols-2 md:gap-3 lg:grid-cols-1 lg:gap-8">
              <h2 className="nx-h3">In the box</h2>
              <ul className="flex flex-col gap-2">
                {product.includes.map((entry, idx) => (
                  <li key={idx} className="flex gap-6">
                    <span className="w-5 shrink-0 font-bold text-primary">{entry.quantity}x</span>
                    <span className="text-nx-neutral-black/50">{entry.item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {product.gallery && <ProductGallery gallery={product.gallery} className="mt-22 md:mt-30 lg:mt-40" />}

        {product.related && product.related.length > 0 && (
          <RelatedProducts products={product.related} className="mt-30 lg:mt-40" />
        )}
      </div>

      <ShopProducts className="mt-30 lg:mt-40" />
      <About title="About" className="my-30 lg:my-40" />
    </div>
  );
}

export default page;
