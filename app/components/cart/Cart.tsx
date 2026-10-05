import { cookies } from "next/headers";
import { getProductShortNames } from "@/app/lib/sanity/queries";
import { CART_COOKIE, getCart } from "@/app/lib/shopify/cart";
import CartIcon from "../icons/CartIcon";
import CartModal from "./CartModal";

// Reads the visitor's cart, so it renders per request: wrap it in <Suspense> with <CartFallback />.
async function Cart() {
  const cartId = (await cookies()).get(CART_COOKIE)?.value;

  let cart = null;
  if (cartId) {
    try {
      cart = await getCart(cartId);
    } catch (error) {
      // A Shopify outage should not take the whole page down with it.
      console.error("Could not load cart:", error);
    }
  }

  const shortNames = cart?.lines.length ? await getProductShortNames() : {};

  return <CartModal cart={cart} shortNames={shortNames} />;
}

export function CartFallback() {
  return (
    <div className="p-2 -m-2">
      <CartIcon />
    </div>
  );
}

export default Cart;
