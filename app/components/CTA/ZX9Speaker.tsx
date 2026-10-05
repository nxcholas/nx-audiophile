import { getCTA } from "@/app/lib/sanity/queries";
import Image from "next/image";
import Button from "../Button";

async function ZX9Speaker() {
  const data = await getCTA("CTA - ZX9 Speaker");
  if (!data) return null;
  const { heading, description, product_image } = data;

  return (
    <section className="nx-container">
      <div className="content relative flex flex-col items-center overflow-hidden rounded-lg bg-primary px-6 pt-14 pb-14 text-center text-nx-neutral-white md:pt-13 md:pb-16 lg:h-140 lg:items-end lg:px-24 lg:pt-33 lg:pb-0 lg:text-left">
        <Image
          className="rings pointer-events-none absolute -top-30 left-1/2 w-139.5 max-w-none -translate-x-1/2 md:-top-72 md:w-236 lg:-top-9 lg:-left-37.5 lg:translate-x-0"
          src={"/pattern-circles.svg"}
          width={944}
          height={944}
          alt=""
        />
        <Image
          src={product_image.asset.url}
          width={410}
          height={498}
          sizes="(min-width: 1024px) 410px, 200px"
          alt={product_image.alt}
          className="speaker-photo relative h-auto w-43 md:w-49 lg:absolute lg:-bottom-4 lg:left-29 lg:w-102.5"
        />
        <div className="text-content relative mt-8 flex flex-col items-center gap-6 md:mt-16 lg:mt-0 lg:w-87.5 lg:items-start">
          <h2 className="nx-h1 max-w-70">{heading}</h2>
          {description && <p className="max-w-87.5 text-nx-neutral-white/75">{description}</p>}
          <Button variant="secondary-dark" href="/speakers/zx9-speaker" className="mt-0 md:mt-4" />
        </div>
      </div>
    </section>
  );
}

export default ZX9Speaker;
