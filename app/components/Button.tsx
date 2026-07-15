import Image from "next/image";

type ButtonTypes = {
  variant: "primary" | "secondary" | "secondary-dark" | "shop";
};

function Button({ variant }: ButtonTypes) {
  return (
    <button
      className={`subtitle max-w-40
        ${variant === "primary" && "bg-primary text-nx-neutral-white hover:bg-primary-light px-6 py-3"}
        ${variant === "secondary" && "bg-nx-neutral-white border border-nx-neutral-black text-nx-neutral-black hover:bg-nx-neutral-black hover:text-nx-neutral-white px-6 py-4 "}
        ${variant === "secondary-dark" && 
          "bg-nx-neutral-black text-nx-neutral-white hover:bg-nx-neutral-white hover:text-nx-neutral-black"
        }
        ${variant === "shop" && "bg-nx-neutral-white hover:text-primary"}
        cursor-pointer flex justify-center items-center gap-2 px-4 py-3`}
    >
      {variant === "primary" && "SEE PRODUCT"}
      {variant === "secondary" && "SEE PRODUCT"}
      {variant === "secondary-dark" && "SEE PRODUCT"}
      {variant === "shop" && "SHOP"}
      {variant === "shop" && (
        <Image src={"/icons/icon-arrow-right.svg"} width={7} height={10} alt="Arrow Right Icon" />
      )}
    </button>
  );
}

export default Button;
