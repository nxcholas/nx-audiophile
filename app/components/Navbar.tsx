import Image from "next/image"
import Link from "next/link";
import { getLogo } from "../lib/sanity/queries"
import CartIcon from "./icons/CartIcon"

export async function Navbar() {
  const logoData = await getLogo();
  const logo = logoData?.logo;

  const links = [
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

  return (
    // desktop
    <div className='w-full h-24 bg-nx-neutral-black flex flex-col text-nx-neutral-white px-40'>
      <div className="flex w-full h-full justify-between items-center">
      <div className='logo'>
        {logo?.asset?.url && (
          <Image src={logo.asset.url} width={143} height={25} alt={logo.alt ?? ""} />
        )}
      </div>
      <ul className="hidden md:flex gap-8">
        {links.map((link, idx) => (
          <li key={idx}>
          <Link href={link.href}>
            <p className="subtitle hover:text-primary-light">{link.text}</p>
          </Link>
        </li>
        ))}
      </ul>
      <div className='cart cursor-pointer'>
        <CartIcon />
      </div>
      </div>
      <div className="border-b border-neutral-700"></div>
    </div>
    // mobile
  )
}

export default Navbar