import Image from "next/image";
import Button from "./Button";

type CategorySchema = {
  text: string;
  imgSrc: string;
  href: string;
};

function ShopProducts() {
  const categoryData = [
    {
      text: "headphones",
      imgSrc: "/product-category-headphones.png",
      href: "/headphones"
    },
    {
      text: "speakers",
      imgSrc: "/product-category-speakers.png",
      href:"speakers",
    },
    {
      text: "earphones",
      imgSrc: "/product-category-earphones.png",
      href: "/earphones"
    },
  ];
  return (
    <div className="flex flex-col md:flex-row justify-evenly items-center w-full py-35 px-20">
      {categoryData.map((category, idx) => (
        <ProductCategory
          key={idx}
          text={category.text}
          imgSrc={category.imgSrc}
          href={category.href}
        />
      ))}
    </div>
  );
}

function ProductCategory({ text, imgSrc, href }: CategorySchema) {
  return (
    <div className="flex flex-col justify-center items-center gap-2 ">
      <Image
        src={imgSrc}
        width={246}
        height={160}
        alt="Product Category Image"
      />
      <h6>{text}</h6>
      <Button variant="shop" href={href} />
    </div>
  );
}

export default ShopProducts;
