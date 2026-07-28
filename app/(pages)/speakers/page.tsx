import About from "@/app/components/About";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import PageBanner from "@/app/components/PageBanner";
import ProductCard from "@/app/components/ProductCard";
import ShopProducts from "@/app/components/ShopProducts";
import { getSpeakers } from "@/app/lib/sanity/queries";

async function page() {
  const data = await getSpeakers();
  return (
    <div className="w-full h-auto">
      <Navbar />
      <PageBanner title="speakers" />
      <div className="w-full px-40">
        {data.products.map((product, i) => (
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
            href={`/speakers/${product.ctaLink.shopifyHandle}`}
          />
        ))}
      </div>
      <ShopProducts />
      <About title="About" />
      <Footer />
    </div>
  );
}

export default page;
