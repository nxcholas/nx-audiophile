import { get_splitContent } from "../lib/sanity/queries";
import Image from "next/image";

async function About({ title }: { title: string }) {
  const data = await get_splitContent(title);
  const { heading, description, image, span } = data;

  const [firstHalf, secondHalf] = heading.split("AUDIO GEAR");

  return (
    <div className="w-full px-70 py-20 h-170 mb-40 flex justify-between">
      <div className="w-1/2 h-full text flex flex-col justify-center gap-12 ">
        <h2 className="w-3/4">
          {firstHalf}
          <span className="text-primary">{span}</span> AUDIO GEAR{secondHalf}
        </h2>
        <p className="w-7/8">{description}</p>
      </div>
      <div className="image w-auto h-full">
        <Image
          className="rounded-lg"
          src={image.asset.url}
          width={image.asset.metadata.dimensions.width}
          height={image.asset.metadata.dimensions.height}
          alt={image.alt}
        />
      </div>
    </div>
  );
}

export default About;
