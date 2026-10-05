import Image from "next/image"
import Button from "./Button"

type ProductHeroSchema = {
  eyebrow: string | null,
  headline: string,
  description: string | null,
  productImage: string,
  imageAlt: string,
  ctaText?: string | null,
  ctaHref?: string
}

function ProductHero({
  eyebrow,
  headline,
  description,
  productImage,
  imageAlt,
  ctaText,
  ctaHref
} : ProductHeroSchema) {
  return (
    <section className="relative overflow-hidden bg-nx-neutral-black text-nx-neutral-white">
      <div className="nx-container relative flex h-127.5 items-center justify-center md:h-160 lg:h-158 lg:justify-start">
        {/* Sits dimmed behind the text on mobile and tablet, and to the right of it on desktop. */}
        <div className="img-container pointer-events-none absolute top-1/2 left-1/2 w-105 -translate-x-1/2 -translate-y-1/2 opacity-50 md:w-140 lg:right-10 lg:left-auto lg:w-125 lg:translate-x-0 lg:opacity-100 xl:w-147.5">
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
          <Image
            className="relative z-10 h-auto w-full"
            width={590}
            height={633}
            sizes="(min-width: 1024px) 590px, (min-width: 768px) 560px, 420px"
            src={productImage}
            alt={imageAlt}
            preload
          />
        </div>
        <div className="content relative z-10 flex max-w-82 flex-col items-center gap-6 text-center md:max-w-95 lg:items-start lg:text-left">
          {eyebrow && (
            <p className="nx-overline text-nx-neutral-white/50">
              {eyebrow}
            </p>
          )}
          <h1>{headline}</h1>
          {description && <p className="max-w-87.5 text-nx-neutral-white/75">{description}</p>}
          <Button variant="primary" href={ctaHref} className="mt-1 lg:mt-4">
            {ctaText}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default ProductHero
