"use client";

import { useState } from "react";
import { ShoppingCart, Check, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";

interface AddToCartSectionProps {
  product: Product;
}

export default function AddToCartSection({ product }: AddToCartSectionProps) {
  const { addToCart, updateQuantity, items } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const cartItem = items.find((i) => i.product.id === product.id);

  function handleDecrement() {
    setQty((q) => Math.max(1, q - 1));
  }

  function handleIncrement() {
    setQty((q) => Math.min(20, q + 1));
  }

  function handleAddToCart() {
    if (cartItem) {
      updateQuantity(product.id, cartItem.quantity + qty);
    } else {
      for (let i = 0; i < qty; i++) {
        addToCart(product);
      }
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="space-y-4">
      {/* Quantity selector */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Quantity
        </label>
        <div className="flex items-center gap-3">
          <button
            onClick={handleDecrement}
            disabled={qty <= 1}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Decrease quantity"
          >
            <Minus size={16} aria-hidden />
          </button>
          <span
            className="w-10 text-center text-lg font-semibold text-[#062B57]"
            aria-live="polite"
            aria-label={`Quantity: ${qty}`}
          >
            {qty}
          </span>
          <button
            onClick={handleIncrement}
            disabled={qty >= 20}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Increase quantity"
          >
            <Plus size={16} aria-hidden />
          </button>
        </div>
      </div>

      {/* Add to cart */}
      <button
        onClick={handleAddToCart}
        className={[
          "flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all duration-200",
          added
            ? "bg-green-500 hover:bg-green-600"
            : "bg-[#0756A8] hover:bg-[#062B57] active:scale-[0.98]",
        ].join(" ")}
        aria-label={
          added ? "Added to cart" : `Add ${qty} ${product.name} to cart`
        }
      >
        {added ? (
          <>
            <Check size={20} aria-hidden />
            Added to Cart!
          </>
        ) : (
          <>
            <ShoppingCart size={20} aria-hidden />
            Add to Cart
          </>
        )}
      </button>

      {cartItem && (
        <p className="text-center text-sm text-gray-500">
          Already in cart:{" "}
          <span className="font-semibold text-[#0756A8]">
            {cartItem.quantity} item{cartItem.quantity !== 1 ? "s" : ""}
          </span>
        </p>
      )}
    </div>
  );
}
