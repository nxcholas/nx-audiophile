import Image from "next/image";
import Link from "next/link";

type CategorySchema = {
  text: string;
  imgSrc: string;
  href: string;
};

const categoryData = [
  {
    text: "headphones",
    imgSrc: "/product-category-headphones.png",
    href: "/headphones",
  },
  {
    text: "speakers",
    imgSrc: "/product-category-speakers.png",
    href: "/speakers",
  },
  {
    text: "earphones",
    imgSrc: "/product-category-earphones.png",
    href: "/earphones",
  },
];

function ShopProducts({ className = "" }: { className?: string }) {
  return (
    <ul className={`nx-container grid gap-4 md:grid-cols-3 md:gap-2.5 lg:gap-7.5 ${className}`}>
      {categoryData.map((category, idx) => (
        <li key={idx}>
          <ProductCategory
            text={category.text}
            imgSrc={category.imgSrc}
            href={category.href}
          />
        </li>
      ))}
    </ul>
  );
}

function ProductCategory({ text, imgSrc, href }: CategorySchema) {
  return (
    // The top margin leaves room for the image, which sticks out above the card.
    <Link
      href={href}
      className="group relative mt-13 flex flex-col items-center rounded-lg bg-nx-neutral-100 pt-22 pb-5.5 lg:mt-20 lg:pt-29 lg:pb-7.5"
    >
      <Image
        src={imgSrc}
        width={219}
        height={204}
        alt=""
        className="absolute -top-13 h-34 w-auto object-contain lg:-top-20 lg:h-45"
      />
      <span className="subtitle text-[15px] tracking-[1.07px] lg:text-lg lg:tracking-[1.3px]">{text}</span>
      <span className="subtitle mt-2 inline-flex items-center gap-3 text-nx-neutral-black/50 transition-colors group-hover:text-primary lg:mt-3.5">
        Shop
        <Image src={"/icons/icon-arrow-right.svg"} width={8} height={12} alt="" />
      </span>
    </Link>
  );
}

export default ShopProducts;
