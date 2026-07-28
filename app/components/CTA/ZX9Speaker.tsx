import { getCTAZX9Speaker } from "@/app/lib/sanity/queries";
import Image from "next/image";
import Button from "../Button";

type CTASchema = {
  heading: string;
};

async function ZX9Speaker() {
  const data = await getCTAZX9Speaker();
  const { heading, description, product_image } = data;

  return (
    <div className="w-full px-70 py-8 mb-8 h-150 flex relative overflow-hidden">
      <div className="rings">
        <Image
          className="absolute left-35 z-1"
          src={"/pattern-circles.svg"}
          width={1000}
          height={500}
          alt="Rings"
        />
      </div>
      <div className="content bg-primary w-full relative flex flex-row-reverse overflow-hidden rounded-lg">
        <div className="speaker-photo z-2 absolute left-50 top-30">
          <Image
            src={product_image.asset.url}
            width={350}
            height={500}
            alt="ZX9 Speaker"
            className=""
          />
        </div>
        <div className="text-content pt-35 flex flex-col text-nx-neutral-white gap-8">
          <h1 className="w-1/2 text-wrap">{heading}</h1>
          <p className="w-1/2">{description}</p>
          <Button variant="secondary-dark" />
        </div>
      </div>
    </div>
  );
}

export default ZX9Speaker;
