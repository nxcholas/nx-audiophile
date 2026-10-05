import { getCTA } from "@/app/lib/sanity/queries";
import Button from "../Button";

async function ZX7Speaker() {
  const data = await getCTA("CTA - ZX7 Speaker");
  if (!data) return null;
  const { heading, product_image } = data;

  return (
    <section className="nx-container">
      <div
        className="content relative flex h-80 w-full flex-col items-start justify-center gap-8 overflow-hidden rounded-lg bg-nx-neutral-100 bg-cover bg-position-[65%_center] bg-no-repeat px-6 md:bg-center md:px-15.5 lg:px-24"
        style={{ backgroundImage: `url(${product_image.asset.url})` }}
      >
        {/* The photo is cropped tight on mobile, so fade it out behind the text to keep it readable. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-r from-nx-neutral-100 from-35% to-transparent to-85% md:hidden"
        />
        <h2 className="nx-h4 relative">{heading}</h2>
        <div className="relative">
          <Button variant="secondary" href="/speakers/zx7-speaker" />
        </div>
      </div>
    </section>
  );
}

export default ZX7Speaker;
