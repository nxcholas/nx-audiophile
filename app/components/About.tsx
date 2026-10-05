import { get_splitContent } from "../lib/sanity/queries";
import Image from "next/image";

async function About({ title, className = "" }: { title: string; className?: string }) {
  const data = await get_splitContent(title);
  if (!data) return null;
  const { heading, description, image, span } = data;

  const [firstHalf, secondHalf] = heading.split("AUDIO GEAR");

  return (
    <section
      className={`nx-container flex flex-col items-center gap-10 text-center md:gap-16 lg:flex-row-reverse lg:justify-between lg:gap-8 lg:text-left ${className}`}
    >
      <div className="image relative h-75 w-full overflow-hidden rounded-lg lg:h-147 lg:w-135 lg:shrink-0">
        <Image
          className="object-cover object-[50%_28%]"
          src={image.asset.url}
          fill
          sizes="(min-width: 1024px) 540px, 100vw"
          alt={image.alt}
        />
      </div>
      <div className="text flex max-w-143 flex-col gap-8 lg:max-w-111">
        <h2>
          {firstHalf}
          <span className="text-primary">{span}</span> AUDIO GEAR{secondHalf}
        </h2>
        <p className="text-nx-neutral-black/50">{description}</p>
      </div>
    </section>
  );
}

export default About;
