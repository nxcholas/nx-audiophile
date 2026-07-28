import About from "./components/About";
import YX1Earphones from "./components/CTA/YX1Earphones";
import ZX7Speaker from "./components/CTA/ZX7Speaker";
import ZX9Speaker from "./components/CTA/ZX9Speaker";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProductHero from "./components/ProductHero";
import ShopProducts from "./components/ShopProducts";
import { getHomepage } from "./lib/sanity/queries"

async function page() {
  // const [result, setResult] = useState(null)


  // const handleClick = async () => {
  //   const data = await getAllProducts();
  //   setResult(data)


  const homepageContent = await getHomepage();

  return (
    <div className="w-full h-auto">
      {/* <button
      className="border bg-white text-black p-2 rounded cursor-pointer hover:bg-white/80"
       onClick={handleClick}>
        API CALL
      </button> */}
      <Navbar />
      <ProductHero 
        eyebrow={homepageContent.hero.eyebrow}
        headline={homepageContent.hero.headline}
        description={homepageContent.hero.description}
        productImage={homepageContent.hero.productImage.asset.url}
        ctaText={homepageContent.hero.ctaText}
        ctaLink={homepageContent.hero.ctaLink}
      />
      <ShopProducts />
      <ZX9Speaker />
      <ZX7Speaker />
      <YX1Earphones />
      <About title="About" />
      <Footer />
    </div>
  )
}

export default page