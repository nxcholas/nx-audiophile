import Image from "next/image";
import Link from "next/link";

type ButtonTypes = {
  variant: "primary" | "secondary" | "secondary-dark" | "shop";
  href?: string;
  onClick?: () => void;
};

function Button({ variant, href, onClick }: ButtonTypes) {
  const buttonEl = (
    <button
      onClick={onClick}
      className={`subtitle max-w-40
        ${variant === "primary" && "bg-primary text-nx-neutral-white hover:bg-primary-light px-6 py-3"}
        ${variant === "secondary" && "bg-transparent border border-nx-neutral-black text-nx-neutral-black hover:bg-nx-neutral-black hover:text-nx-neutral-white hover:border-none cursor-pointer"}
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

  if (href) {
    return <Link href={href}>{buttonEl}</Link>;
  }

  return buttonEl;
}

export default Button;
