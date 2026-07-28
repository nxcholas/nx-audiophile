import { getLogo } from "../lib/sanity/queries";
import Image from "next/image";
import Link from "next/link";

async function Footer() {
  const logoData = await getLogo();
  const logo = logoData?.logo;
  const links = [
    {
      text: "home",
      href: "/",
    },
    {
      text: "headphones",
      href: "/headphones",
    },
    {
      text: "speakers",
      href: "/speakers",
    },
    {
      text: "earphones",
      href: "/earphones",
    },
  ];

  return (
    <div className="w-full h-100 bg-nx-neutral-black px-65 py-30 flex justify-between">
      <div className="w-1/2 flex flex-col gap-12">
        <div className="logo">
          {logo?.asset?.url && (
            <Image
              src={logo.asset.url}
              width={143}
              height={25}
              alt={logo.alt ?? ""}
            />
          )}
        </div>
        <div className="text-neutral-400">
          <p>
            Audiophile is an all in one stop to fulfill your audio needs. We're
            a small team of music lovers and sound specialists who are devoted
            to helping you get the most out of personal audio. Come and visit
            our demo facility - we’re open 7 days a week.
          </p>
        </div>
        <div className="text-neutral-400">
          <p>Copyright 2021. All Rights Reserved</p>
        </div>
      </div>
      <div className="w-auto flex flex-col gap-40">
        <ul className="hidden md:flex gap-8">
          {links.map((link, idx) => (
            <li key={idx}>
              <Link href={link.href}>
                <p className="subtitle text-nx-neutral-white hover:text-primary-light">
                  {link.text}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="social-icons flex justify-end gap-4">
          <Image
            src={"/icons/icon-facebook.svg"}
            width={24}
            height={24}
            alt="Facebook Icon"
          />
                    <Image
            src={"/icons/icon-twitter.svg"}
            width={24}
            height={24}
            alt="Twitter Icon"
          />
                    <Image
            src={"/icons/icon-instagram.svg"}
            width={24}
            height={24}
            alt="Instagram Icon"
          />
        </div>
      </div>
    </div>
  );
}

export default Footer;
