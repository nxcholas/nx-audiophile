import Image from "next/image";
import Button from "./Button";

type CategorySchema = {
  text: string,
  imgSrc: string,
}

function ShopProducts() {
    const categoryData = [
    {
      text: "headphones",
      imgSrc: "/product-category-headphones.png"
    },
    {
      text: "earphones",
      imgSrc: "/product-category-earphones.png"
    },
    {
      text: "speakers",
      imgSrc: "/product-category-speakers.png"
    },
  ]
  return (
    <div className="flex flex-col md:flex-row justify-evenly items-center w-full py-35 px-20">
      {categoryData.map((category, idx) => (
        <ProductCategory key={idx} text={category.text} imgSrc={category.imgSrc}/>
      ))}
    </div>
  )
}

function ProductCategory ({text, imgSrc}: CategorySchema) {
  return (
    <div className="flex flex-col justify-center items-center gap-2 ">
      <Image src={imgSrc} width={246} height={160} alt="Product Category Image" />
      <h6>{text}</h6>
      <Button variant="shop" />
    </div>
  )
}

export default ShopProducts