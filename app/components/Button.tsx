import Image from "next/image";
import Link from "next/link";

type ButtonTypes = {
  variant: "primary" | "secondary" | "secondary-dark" | "shop";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  // Defaults to "SEE PRODUCT" ("SHOP" for the shop variant).
  children?: React.ReactNode;
};

const variantClasses = {
  primary: "h-12 min-w-40 px-6 bg-primary text-nx-neutral-white hover:bg-primary-light",
  secondary:
    "h-12 min-w-40 px-6 border border-nx-neutral-black text-nx-neutral-black hover:bg-nx-neutral-black hover:text-nx-neutral-white",
  "secondary-dark": "h-12 min-w-40 px-6 bg-nx-neutral-black text-nx-neutral-white hover:bg-[#4C4C4C]",
  shop: "gap-3 text-nx-neutral-black/50 hover:text-primary",
};

function Button({ variant, href, onClick, type = "button", disabled, className = "", children }: ButtonTypes) {
  const classes = `subtitle inline-flex items-center justify-center cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      {children ?? (variant === "shop" ? "SHOP" : "SEE PRODUCT")}
      {variant === "shop" && (
        <Image src={"/icons/icon-arrow-right.svg"} width={8} height={12} alt="" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}

export default Button;
