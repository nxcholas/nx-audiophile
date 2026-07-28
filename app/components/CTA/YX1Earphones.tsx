import { get_cta_yx1_speaker } from "@/app/lib/sanity/queries";
import Image from "next/image";
import Button from "../Button";

async function YX1Earphones() {
  const data = await get_cta_yx1_speaker();
  const { heading, product_image } = data;
  return (
    <div className="w-full h-110 px-70 flex gap-4 mb-16">
      <div className="image w-1/2 h-full rounded-lg">
        <Image
          src={product_image.asset.url}
          width={1000}
          height={320}
          alt={product_image.alt}
        />
      </div>
      <div className="text w-1/2 h-full flex flex-col gap-12 px-24 py-35">
      <h2>{heading}</h2>
      <Button variant="secondary" />
      </div>
    </div>
  );
}

export default YX1Earphones;
