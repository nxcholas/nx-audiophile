import { cacheLife, cacheTag } from "next/cache";
import { shopifyFetch } from "./client";
import type { Money } from "./money";

export type ShopifyProduct = {
  id: string;
  title: string;
  handle: string;
  availableForSale: boolean;
  variants: {
    nodes: {
      id: string;
      availableForSale: boolean;
      price: Money;
    }[];
  };
};

// Commerce data only: the product page content comes from Sanity.
export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("shopify-products");

  const data = await shopifyFetch<{ product: ShopifyProduct | null }>({
    query: `query ProductByHandle($handle: String!) {
      product(handle: $handle) {
        id
        title
        handle
        availableForSale
        variants(first: 1) {
          nodes {
            id
            availableForSale
            price {
              amount
              currencyCode
            }
          }
        }
      }
    }`,
    variables: { handle },
  });

  return data.product;
}
