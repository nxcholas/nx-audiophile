import { getCTA } from "@/app/lib/sanity/queries";
import Image from "next/image";
import Button from "../Button";

async function YX1Earphones() {
  const data = await getCTA("CTA - YX1 Earphones");
  if (!data) return null;
  const { heading, product_image } = data;

  return (
    <section className="nx-container grid gap-6 md:grid-cols-2 md:gap-3 lg:gap-7.5">
      <div className="image relative h-50 overflow-hidden rounded-lg md:h-80">
        <Image
          src={product_image.asset.url}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          alt={product_image.alt}
          className="object-cover"
        />
      </div>
      <div className="text flex h-50 flex-col items-start justify-center gap-8 rounded-lg bg-nx-neutral-100 px-6 md:h-80 md:px-10 lg:px-24">
        <h2 className="nx-h4">{heading}</h2>
        <Button variant="secondary" href="/earphones/yx1-wireless-earphones" />
      </div>
    </section>
  );
}

export default YX1Earphones;
