import Image from "next/image"
import Button from "./Button"

type ProductHeroSchema = {
  eyebrow: string,
  headline: string,
  description: string,
  productImage: string,
  ctaText: string,
  ctaLink: string
}

function ProductHero({
  eyebrow,
  headline,
  description,
  productImage,
  ctaText,
  ctaLink
} : ProductHeroSchema) {
  return (
    <div className='relative w-full h-183 px-40 overflow-hidden bg-nx-neutral-black flex text-white justify-between'>
      <div className="content w-2/5 text-wrap pt-45 flex flex-col text-left gap-8">
        <p className="nx-overline text-nx-neutral-white/50">
          {eyebrow}
        </p>
        <h1>{headline}</h1>
        <p className="w-1/2">{description}</p>
        <Button variant="primary" />
      </div>
      <div className="absolute right-55 bottom-20 img-container">
        <div
          className="absolute -inset-5 z-0 rounded-full blur-3xl scale-125"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.12) 45%, rgba(255,255,255,0) 70%)"
          }}
        />
        <div
          className="absolute -inset-5 z-0 rounded-full scale-125 mix-blend-overlay opacity-60"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            maskImage:
              "radial-gradient(circle, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 45%, rgba(0,0,0,0) 70%)",
            WebkitMaskImage:
              "radial-gradient(circle, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 45%, rgba(0,0,0,0) 70%)"
          }}
        />
        <Image className="relative z-10" width={590} height={600} src={productImage} alt="XX99 Mark II Headphones Image" />
      </div>
    </div>
  )
}

export default ProductHero