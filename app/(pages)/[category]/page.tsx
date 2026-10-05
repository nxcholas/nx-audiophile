import type { Metadata } from "next";
import { notFound } from "next/navigation";
import About from "@/app/components/About";
import PageBanner from "@/app/components/PageBanner";
import ProductCard from "@/app/components/ProductCard";
import ShopProducts from "@/app/components/ShopProducts";
import { CATEGORIES, getCategoryProducts, isCategory } from "@/app/lib/sanity/queries";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return {};

  return {
    title: category[0].toUpperCase() + category.slice(1),
    description: `Shop Audiophile ${category}.`,
  };
}

async function page({ params }: CategoryPageProps) {
  const { category } = await params;

  if (!isCategory(category)) {
    notFound();
  }

  const products = await getCategoryProducts(category);

  return (
    <div className="w-full h-auto">
      <PageBanner title={category} />
      <div className="nx-container mt-16 flex flex-col gap-30 md:mt-30 lg:mt-40 lg:gap-40">
        {products.map((product, i) => (
          <ProductCard
            key={i}
            index={i}
            eyebrow={product.eyebrow}
            headline={product.headline}
            description={product.description}
            image={product.productImage.asset.url}
            alt={product.productImage.alt}
            imgWidth={product.productImage.asset.metadata.dimensions.width}
            imgHeight={product.productImage.asset.metadata.dimensions.height}
            href={product.ctaLink?.shopifyHandle ? `/${category}/${product.ctaLink.shopifyHandle}` : undefined}
          />
        ))}
      </div>
      <ShopProducts className="mt-30 lg:mt-40" />
      <About title="About" className="my-30 lg:my-40" />
    </div>
  );
}

export default page;
