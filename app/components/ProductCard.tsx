import Image from "next/image";
import Button from "./Button";

type ProductCardProps = {
  index: number;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
  imgWidth: number;
  imgHeight: number;
  href: string;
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
    <div className={`flex ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"} px-40 py-20 gap-8 `}>
      <div className="image w-1/2 relative flex flex-col items-center justify-center">
        <div
          aria-hidden
          className="absolute bottom-1/4 left-1/2 -translate-x-1/2 h-12 w-3/5 rounded-[50%] blur-2xl z-0"
          style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
        />
        <Image src={image} width={imgWidth} height={imgHeight} alt={alt} className="relative z-10" />
      </div>
      <div className="text-content flex flex-col gap-14 w-1/2 pt-35">
        <p className="nx-overline text-primary">{eyebrow}</p>
        <h1>{headline}</h1>
        <p>{description}</p>
        <Button variant="primary" href={href}/>
      </div>
    </div>
  );
}

export default ProductCard;
