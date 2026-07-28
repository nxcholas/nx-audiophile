import { getCTAZX7Speaker } from "@/app/lib/sanity/queries";
import Button from "../Button";

async function ZX7Speaker() {
  const data = await getCTAZX7Speaker();
  const { heading, product_image } = data;

  return (
    <div className="w-full h-100 px-70 mb-16">
      <div
        className="bg-center bg-cover bg-no-repeat w-full h-full rounded-lg"
        style={{ backgroundImage: `url(${product_image.asset.url})` }}
      >
        <div className="content w-1/3 flex flex-col justify-center items-left gap-12 px-24 py-35">
        <h2>{heading}</h2>
        <Button variant="secondary" />
        </div>
      </div>
    </div>
  );
}

export default ZX7Speaker;
