import Image from "next/image";
import Button from "./Button";

type ProductCardProps = {
  index: number;
  eyebrow: string | null;
  headline: string;
  description: string | null;
  image: string;
  alt: string;
  imgWidth: number;
  imgHeight: number;
  href?: string;
};

function ProductCard({
  index,
  eyebrow,
  headline,
  description,
  image,
  alt,
  imgWidth,
  imgHeight,
  href,
}: ProductCardProps) {
  return (
    <article
      className={`flex flex-col items-center gap-8 md:gap-13 lg:gap-31 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
    >
      <div className="image relative flex h-88 w-full items-center justify-center overflow-hidden rounded-lg bg-nx-neutral-100 lg:h-140 lg:w-135 lg:shrink-0">
        <div
          aria-hidden
          className="absolute bottom-[12%] left-1/2 -translate-x-1/2 h-12 w-3/5 rounded-[50%] blur-2xl z-0"
          style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
        />
        <Image
          src={image}
          width={imgWidth}
          height={imgHeight}
          sizes="(min-width: 1024px) 540px, 400px"
          alt={alt}
          className="relative z-10 h-full w-auto object-contain"
          preload={index === 0}
        />
      </div>
      <div className="text-content flex max-w-143 flex-col items-center gap-6 text-center lg:max-w-111 lg:items-start lg:text-left">
        {eyebrow && <p className="nx-overline text-primary">{eyebrow}</p>}
        <h2>{headline}</h2>
        {description && <p className="text-nx-neutral-black/50">{description}</p>}
        <Button variant="primary" href={href} className="lg:mt-4" />
      </div>
    </article>
  );
}

export default ProductCard;
