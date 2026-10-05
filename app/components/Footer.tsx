import { getLogo } from "../lib/sanity/queries";
import Image from "next/image";
import Link from "next/link";
import { navLinks } from "./Navbar";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    icon: "/icons/icon-facebook.svg",
    width: 24,
    height: 24,
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: "/icons/icon-twitter.svg",
    width: 24,
    height: 20,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com",
    icon: "/icons/icon-instagram.svg",
    width: 24,
    height: 24,
  },
];

async function Footer() {
  const logoData = await getLogo();
  const logo = logoData?.logo;

  return (
    <footer className="bg-nx-neutral-black text-nx-neutral-white">
      <div className="nx-container relative grid justify-items-center gap-12 pt-13 pb-9.5 text-center md:grid-cols-2 md:justify-items-start md:gap-8 md:pt-15 md:pb-11.5 md:text-left lg:gap-y-9 lg:pt-19 lg:pb-12">
        <div aria-hidden className="absolute top-0 left-1/2 h-1 w-25 -translate-x-1/2 bg-primary md:left-10 md:translate-x-0" />

        <Link href="/" aria-label="Audiophile home" className="md:col-span-2 lg:col-span-1">
          {logo?.asset?.url && (
            <Image
              src={logo.asset.url}
              width={143}
              height={25}
              alt={logo.alt ?? ""}
            />
          )}
        </Link>

        <nav aria-label="Footer" className="md:col-span-2 lg:col-span-1 lg:justify-self-end">
          <ul className="flex flex-col gap-4 md:flex-row md:gap-8.5">
            {navLinks.map((link, idx) => (
              <li key={idx}>
                <Link href={link.href} className="subtitle transition-colors hover:text-primary">
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-nx-neutral-white/50 md:col-span-2 md:mb-12 lg:col-span-1 lg:mb-0 lg:max-w-135">
          Audiophile is an all in one stop to fulfill your audio needs. We&apos;re
          a small team of music lovers and sound specialists who are devoted
          to helping you get the most out of personal audio. Come and visit
          our demo facility - we’re open 7 days a week.
        </p>

        <p className="font-bold text-nx-neutral-white/50 lg:col-start-1 lg:row-start-3 lg:mt-5">
          Copyright 2021. All Rights Reserved
        </p>

        <ul className="flex items-center gap-4 md:justify-self-end lg:col-start-2 lg:row-start-2 lg:self-end">
          {socialLinks.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="block text-nx-neutral-white transition-colors hover:text-primary"
              >
                {/* The icon is used as a mask so it takes the link's text color on hover. */}
                <span
                  aria-hidden
                  className="block bg-current"
                  style={{
                    width: social.width,
                    height: social.height,
                    mask: `url(${social.icon}) center / contain no-repeat`,
                  }}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
