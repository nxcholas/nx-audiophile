import { notFound } from "next/navigation"
import Navbar from "@/app/components/Navbar"
import { getProductByHandle } from "@/app/api/shopifyFetch"

type ShopifyProduct = {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml: string;
  featuredImage: {
    url: string;
    altText: string | null;
    width: number;
    height: number;
  } | null;
  images: {
    nodes: {
      url: string;
      altText: string | null;
      width: number;
      height: number;
    }[];
  };
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
  variants: {
    nodes: {
      id: string;
      title: string;
      availableForSale: boolean;
      price: { amount: string; currencyCode: string };
    }[];
  };
};

async function page({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;

  const { body } = await getProductByHandle(handle);
  const product: ShopifyProduct | null = body?.data?.product ?? null;

  if (!product) {
    notFound();
  }

  return (
    <div className="w-full h-auto">
      <Navbar />
      {/* go back component here */}
      {/* add shopify metafields */}
    </div>
  )
}

export default page