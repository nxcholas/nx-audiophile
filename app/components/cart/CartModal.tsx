"use client";

import Image from "next/image";
import { useEffect, useOptimistic, useRef, useState, useTransition } from "react";
import { clearCart, updateCartLine } from "@/app/actions/cart";
import type { Cart } from "@/app/lib/shopify/cart";
import { formatMoney } from "@/app/lib/shopify/money";
import Button from "../Button";
import CartIcon from "../icons/CartIcon";
import QuantitySelector from "../QuantitySelector";
import { useCartUI } from "./CartProvider";

type CartModalProps = {
  cart: Cart | null;
  // Shopify handle -> short display name from Sanity.
  shortNames: Record<string, string>;
};

type OptimisticUpdate = { lineId: string; quantity: number } | "clear";

// Mirrors what Shopify will return, so the cart responds before the request finishes.
function applyUpdate(cart: Cart | null, update: OptimisticUpdate): Cart | null {
  if (!cart) return cart;

  const lines =
    update === "clear"
      ? []
      : cart.lines
          .map((line) => (line.id === update.lineId ? { ...line, quantity: update.quantity } : line))
          .filter((line) => line.quantity > 0);

  const subtotal = lines.reduce((sum, line) => sum + Number(line.merchandise.price.amount) * line.quantity, 0);

  return {
    ...cart,
    lines,
    totalQuantity: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: { ...cart.subtotal, amount: subtotal.toFixed(2) },
  };
}

function CartModal({ cart, shortNames }: CartModalProps) {
  const { isOpen, openCart, closeCart } = useCartUI();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [optimisticCart, updateOptimisticCart] = useOptimistic(cart, applyUpdate);
  const [, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const lines = optimisticCart?.lines ?? [];
  const totalQuantity = optimisticCart?.totalQuantity ?? 0;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function changeQuantity(lineId: string, quantity: number) {
    setError(null);
    startTransition(async () => {
      updateOptimisticCart({ lineId, quantity });
      const result = await updateCartLine(lineId, quantity);
      if (!result.ok) setError(result.error);
    });
  }

  function removeAll() {
    setError(null);
    startTransition(async () => {
      updateOptimisticCart("clear");
      const result = await clearCart();
      if (!result.ok) setError(result.error);
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={openCart}
        aria-label={`Open cart, ${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`}
        className="relative -m-2 cursor-pointer p-2"
      >
        <CartIcon />
        {totalQuantity > 0 && (
          <span className="absolute -top-0.5 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-primary px-1 text-[11px] leading-none font-bold text-nx-neutral-white">
            {totalQuantity}
          </span>
        )}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="cart-title"
        onClose={closeCart}
        // The content fills the dialog, so a click that lands on the dialog itself is on the backdrop.
        onClick={(event) => {
          if (event.target === event.currentTarget) closeCart();
        }}
        className="fixed top-28.5 right-6 bottom-auto left-auto m-0 max-h-[calc(100dvh-138px)] w-[calc(100%-48px)] max-w-[377px] overflow-y-auto rounded-lg bg-nx-neutral-white p-0 text-nx-neutral-black backdrop:bg-black/40 md:right-10 lg:top-32 lg:right-[max(40px,calc((100vw-1110px)/2))]"
      >
        <div className="flex flex-col gap-8 px-6 py-8 md:px-8">
          <div className="flex items-center justify-between">
            <h2 id="cart-title" className="nx-h6">
              Cart ({totalQuantity})
            </h2>
            {lines.length > 0 && (
              <button
                type="button"
                onClick={removeAll}
                className="cursor-pointer text-nx-neutral-black/50 underline hover:text-primary"
              >
                Remove all
              </button>
            )}
          </div>

          {lines.length === 0 ? (
            <p className="py-6 text-center text-nx-neutral-black/50">Your cart is empty.</p>
          ) : (
            <>
              <ul className="flex flex-col gap-6">
                {lines.map((line) => {
                  const { product, image, price } = line.merchandise;
                  const name = shortNames[product.handle] ?? product.title;

                  return (
                    <li key={line.id} className="flex items-center gap-3 md:gap-4">
                      <div className="size-16 shrink-0 overflow-hidden rounded-lg bg-nx-neutral-100">
                        {image && (
                          <Image
                            src={image.url}
                            width={64}
                            height={64}
                            alt={image.altText ?? ""}
                            className="size-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="leading-5 font-bold">{name}</p>
                        <p className="text-sm font-bold text-nx-neutral-black/50">{formatMoney(price)}</p>
                      </div>
                      <QuantitySelector
                        size="small"
                        label={name}
                        quantity={line.quantity}
                        min={0}
                        onChange={(quantity) => changeQuantity(line.id, quantity)}
                      />
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between">
                <p className="uppercase text-nx-neutral-black/50">Total</p>
                <p className="nx-h6">{optimisticCart && formatMoney(optimisticCart.subtotal)}</p>
              </div>

              {error && (
                <p role="alert" className="text-sm text-[#CD2C2C]">
                  {error}
                </p>
              )}

              <Button variant="primary" href={optimisticCart?.checkoutUrl} className="w-full">
                Checkout
              </Button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}

export default CartModal;
