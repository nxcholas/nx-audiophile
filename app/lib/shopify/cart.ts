import { shopifyFetch } from "./client";
import type { Money } from "./money";

export const CART_COOKIE = "cartId";

export type CartLine = {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    price: Money;
    image: { url: string; altText: string | null } | null;
    product: { handle: string; title: string };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  subtotal: Money;
  lines: CartLine[];
};

type ShopifyCart = Omit<Cart, "subtotal" | "lines"> & {
  cost: { subtotalAmount: Money };
  lines: { nodes: CartLine[] };
};

type CartMutationPayload = {
  cart: ShopifyCart | null;
  userErrors: { message: string }[];
};

const CART_FRAGMENT = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        amount
        currencyCode
      }
    }
    lines(first: 100) {
      nodes {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            price {
              amount
              currencyCode
            }
            image {
              url
              altText
            }
            product {
              handle
              title
            }
          }
        }
      }
    }
  }
`;

function normalizeCart(cart: ShopifyCart): Cart {
  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    totalQuantity: cart.totalQuantity,
    subtotal: cart.cost.subtotalAmount,
    lines: cart.lines.nodes,
  };
}

function unwrapMutation(payload: CartMutationPayload): Cart {
  if (payload.userErrors.length || !payload.cart) {
    throw new Error(payload.userErrors[0]?.message ?? "Shopify did not return a cart");
  }
  return normalizeCart(payload.cart);
}

// Returns null when the cart no longer exists, e.g. it expired or its checkout was completed.
export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: ShopifyCart | null }>({
    query: `query Cart($cartId: ID!) {
      cart(id: $cartId) {
        ...CartFields
      }
    }
    ${CART_FRAGMENT}`,
    variables: { cartId },
  });

  return data.cart ? normalizeCart(data.cart) : null;
}

export async function createCart(lines: { merchandiseId: string; quantity: number }[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartCreate: CartMutationPayload }>({
    query: `mutation CartCreate($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) {
        cart {
          ...CartFields
        }
        userErrors {
          message
        }
      }
    }
    ${CART_FRAGMENT}`,
    variables: { lines },
  });

  return unwrapMutation(data.cartCreate);
}

export async function addCartLines(
  cartId: string,
  lines: { merchandiseId: string; quantity: number }[],
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesAdd: CartMutationPayload }>({
    query: `mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          ...CartFields
        }
        userErrors {
          message
        }
      }
    }
    ${CART_FRAGMENT}`,
    variables: { cartId, lines },
  });

  return unwrapMutation(data.cartLinesAdd);
}

export async function updateCartLines(
  cartId: string,
  lines: { id: string; quantity: number }[],
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesUpdate: CartMutationPayload }>({
    query: `mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart {
          ...CartFields
        }
        userErrors {
          message
        }
      }
    }
    ${CART_FRAGMENT}`,
    variables: { cartId, lines },
  });

  return unwrapMutation(data.cartLinesUpdate);
}

export async function removeCartLines(cartId: string, lineIds: string[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesRemove: CartMutationPayload }>({
    query: `mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart {
          ...CartFields
        }
        userErrors {
          message
        }
      }
    }
    ${CART_FRAGMENT}`,
    variables: { cartId, lineIds },
  });

  return unwrapMutation(data.cartLinesRemove);
}
