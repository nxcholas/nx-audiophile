"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import {
  CART_COOKIE,
  addCartLines,
  createCart,
  getCart,
  removeCartLines,
  updateCartLines,
} from "@/app/lib/shopify/cart";

export type CartActionResult = { ok: true } | { ok: false; error: string };

const MAX_QUANTITY = 99;
const GENERIC_ERROR = "Something went wrong updating your cart. Please try again.";

// Server Functions can be called with any payload, so the arguments are checked here.
function isQuantity(value: unknown, min: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= min && value <= MAX_QUANTITY;
}

function isGid(value: unknown, type: string): value is string {
  return typeof value === "string" && value.startsWith(`gid://shopify/${type}/`);
}

async function saveCartId(cartId: string) {
  (await cookies()).set(CART_COOKIE, cartId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function addToCart(merchandiseId: string, quantity: number): Promise<CartActionResult> {
  if (!isGid(merchandiseId, "ProductVariant") || !isQuantity(quantity, 1)) {
    return { ok: false, error: GENERIC_ERROR };
  }

  const lines = [{ merchandiseId, quantity }];
  const cartId = (await cookies()).get(CART_COOKIE)?.value;

  try {
    // The stored cart may be gone (expired or checked out), in which case a new one is started.
    const existingCart = cartId ? await getCart(cartId) : null;

    if (existingCart) {
      await addCartLines(existingCart.id, lines);
    } else {
      const cart = await createCart(lines);
      await saveCartId(cart.id);
    }
  } catch (error) {
    console.error("addToCart failed:", error);
    return { ok: false, error: GENERIC_ERROR };
  }

  refresh();
  return { ok: true };
}

// A quantity of 0 removes the line.
export async function updateCartLine(lineId: string, quantity: number): Promise<CartActionResult> {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;

  if (!cartId || !isGid(lineId, "CartLine") || !isQuantity(quantity, 0)) {
    return { ok: false, error: GENERIC_ERROR };
  }

  try {
    if (quantity === 0) {
      await removeCartLines(cartId, [lineId]);
    } else {
      await updateCartLines(cartId, [{ id: lineId, quantity }]);
    }
  } catch (error) {
    console.error("updateCartLine failed:", error);
    return { ok: false, error: GENERIC_ERROR };
  }

  refresh();
  return { ok: true };
}

export async function clearCart(): Promise<CartActionResult> {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;

  if (!cartId) {
    return { ok: true };
  }

  try {
    const cart = await getCart(cartId);
    if (cart?.lines.length) {
      await removeCartLines(cartId, cart.lines.map((line) => line.id));
    }
  } catch (error) {
    console.error("clearCart failed:", error);
    return { ok: false, error: GENERIC_ERROR };
  }

  refresh();
  return { ok: true };
}
