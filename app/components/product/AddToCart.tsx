"use client";

import { useState, useTransition } from "react";
import { addToCart } from "@/app/actions/cart";
import Button from "../Button";
import QuantitySelector from "../QuantitySelector";
import { useCartUI } from "../cart/CartProvider";

type AddToCartProps = {
  // Shopify variant gid, e.g. "gid://shopify/ProductVariant/123".
  variantId: string;
  productName: string;
  availableForSale: boolean;
};

function AddToCart({ variantId, productName, availableForSale }: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { openCart } = useCartUI();

  function handleAdd() {
    setError(null);
    startTransition(async () => {
      const result = await addToCart(variantId, quantity);
      if (result.ok) {
        setQuantity(1);
        openCart();
      } else {
        setError(result.error);
      }
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <QuantitySelector
          label={productName}
          quantity={quantity}
          onChange={setQuantity}
          disabled={isPending || !availableForSale}
        />
        <Button variant="primary" onClick={handleAdd} disabled={isPending || !availableForSale}>
          {!availableForSale ? "Sold out" : isPending ? "Adding..." : "Add to cart"}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-[#CD2C2C]">
          {error}
        </p>
      )}
    </div>
  );
}

export default AddToCart;
