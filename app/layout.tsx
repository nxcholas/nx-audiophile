import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { CartProvider } from "./components/cart/CartProvider";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import "./globals.css";


const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "NX-Audiophile",
    template: "%s | NX-Audiophile",
  },
  description: "E-commerce Application built with Next.js, Shopify, and Sanity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
