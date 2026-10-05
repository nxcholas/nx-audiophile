import Image from "next/image"
import Link from "next/link";
import { Suspense } from "react";
import { getLogo } from "../lib/sanity/queries"
import Cart, { CartFallback } from "./cart/Cart";
import MobileMenu from "./MobileMenu";
import ShopProducts from "./ShopProducts";

export const navLinks = [
  {
    text: "home",
    href: "/"
  },
  {
    text: "headphones",
    href: "/headphones"
  },
  {
    text: "speakers",
    href: "/speakers"
  },
  {
    text: "earphones",
    href: "/earphones"
  },
]

export async function Navbar() {
  const logoData = await getLogo();
  const logo = logoData?.logo;

  return (
    <header className="relative z-30 bg-nx-neutral-black text-nx-neutral-white">
      <div className="nx-container">
        <div className="flex h-22.5 items-center justify-between border-b border-nx-neutral-white/20 lg:h-24">
          {/* mobile + tablet */}
          <MobileMenu>
            <ShopProducts className="pt-8 pb-9 md:pt-14 md:pb-17" />
          </MobileMenu>
          <Link href="/" aria-label="Audiophile home" className="md:mr-auto md:ml-10.5 lg:m-0">
            {logo?.asset?.url && (
              <Image src={logo.asset.url} width={143} height={25} alt={logo.alt ?? ""} preload />
            )}
          </Link>
          {/* desktop */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-8.5">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="subtitle transition-colors hover:text-primary">
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Suspense fallback={<CartFallback />}>
            <Cart />
          </Suspense>
        </div>
      </div>
    </header>
  )
}

export default Navbar
