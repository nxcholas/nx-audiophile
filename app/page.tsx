import About from "./components/About";
import YX1Earphones from "./components/CTA/YX1Earphones";
import ZX7Speaker from "./components/CTA/ZX7Speaker";
import ZX9Speaker from "./components/CTA/ZX9Speaker";
import ProductHero from "./components/ProductHero";
import ShopProducts from "./components/ShopProducts";
import { getHomepage, type HomepageData } from "./lib/sanity/queries"

function getHeroHref({ ctaLink, linkedProduct }: HomepageData["hero"]) {
  if (ctaLink?.linkType === "external") {
    return ctaLink.externalUrl ?? undefined;
  }
  // The handle set in Sanity has to match a product document for the link to resolve.
  return linkedProduct ? `/${linkedProduct.category}/${linkedProduct.handle}` : undefined;
}

async function page() {
  const homepageContent = await getHomepage();
  const { hero } = homepageContent;

  return (
    <div className="w-full h-auto">
      <ProductHero
        eyebrow={hero.eyebrow}
        headline={hero.headline}
        description={hero.description}
        productImage={hero.productImage.asset.url}
        imageAlt={hero.productImage.alt}
        ctaText={hero.ctaText}
        ctaHref={getHeroHref(hero)}
      />
      <ShopProducts className="mt-10 md:mt-24 lg:mt-30" />
      <div className="mt-30 flex flex-col gap-6 md:mt-24 md:gap-8 lg:mt-42 lg:gap-12">
        <ZX9Speaker />
        <ZX7Speaker />
        <YX1Earphones />
      </div>
      <About title="About" className="my-30 md:my-24 lg:my-50" />
    </div>
  )
}

export default page
