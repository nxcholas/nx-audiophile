type ShopifyParams = {
  query: string;
  variables?: Record<string, unknown>;
};

// Server-only: the Storefront token is not exposed to the browser.
export async function shopifyFetch<T>({ query, variables }: ShopifyParams): Promise<T> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const endpoint = `https://${domain}/api/2026-07/graphql.json`;
  const key = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  const result = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": key ?? "",
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!result.ok) {
    throw new Error(`Shopify request failed with status ${result.status}`);
  }

  const body = await result.json();

  if (body.errors?.length) {
    throw new Error(`Shopify request failed: ${body.errors[0].message}`);
  }

  return body.data;
}
