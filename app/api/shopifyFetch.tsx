'use server'
import { NextResponse } from "next/server";

type ShopifyParams = {
  query: string,
  variables?: any
}

export async function shopifyFetch({ query, variables }: ShopifyParams) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const endpoint = `https://${domain}/api/2026-07/graphql.json`
  const key = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  try {
    const result = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': key ?? ''
      },
      body: JSON.stringify({ query, variables })
    });


    return {
      status: result.status,
      body: await result.json()
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      status: 500,
      error: 'Error receiving data'
    };
  }
}

export async function getProductByHandle(handle: string) {
  return shopifyFetch({
    query: `query ProductByHandle($handle: String!) {
      product(handle: $handle) {
    id
    title
    handle
    featuredImage {
      url
      altText
    }
    variants(first: 25) {
      edges {
        node {
          id
          title
          price {
            amount
            currencyCode
          }
          selectedOptions {
            name
            value
          }
          image {
            url
            altText
          }
        }
      }
    }
  }
    }`,
    variables: { handle },
  });
}

export async function getAllProducts() {
  return shopifyFetch({
    query: `{
        products(first: 10) {
    nodes {
      id
      title
      media(first: 1) {
        nodes {
          ... on MediaImage {
            id
            image {
              url
              altText
            }
          }
        }
      }
    }
  }}`,
  });
}
