"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingCart, ArrowLeft, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, totalItems, totalPrice } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F5F8FC]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center px-4 py-20 text-center">
          <ShoppingCart
            size={80}
            className="mb-5 text-gray-200"
            aria-hidden
          />
          <h1 className="mb-3 text-2xl font-bold text-[#062B57]">
            Your cart is empty
          </h1>
          <p className="mb-8 max-w-xs text-gray-500">
            Looks like you haven&apos;t added anything yet. Browse our products
            and find something you&apos;ll love!
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0756A8] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#062B57]"
          >
            <ArrowLeft size={18} aria-hidden />
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const shippingThreshold = 500;
  const shipping = totalPrice >= shippingThreshold ? 0 : 9.99;
  const tax = Math.round(totalPrice * 0.08 * 100) / 100;
  const orderTotal = totalPrice + shipping + tax;

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">

        {/* Heading */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#062B57] sm:text-3xl">
              Shopping Cart
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {totalItems} item{totalItems !== 1 ? "s" : ""}
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#0756A8] transition-colors hover:text-[#062B57]"
          >
            <ArrowLeft size={15} aria-hidden />
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Cart items */}
          <div className="lg:col-span-2">
            <ul className="space-y-4" role="list" aria-label="Cart items">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:gap-5 sm:p-5"
                >
                  {/* Product image */}
                  <Link
                    href={`/product/${product.id}`}
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50 sm:h-28 sm:w-28"
                    aria-label={`View ${product.name}`}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex flex-1 flex-col gap-2 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${product.id}`}
                          className="font-semibold text-[#062B57] transition-colors hover:text-[#0756A8] line-clamp-2"
                        >
                          {product.name}
                        </Link>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Tag size={10} aria-hidden />
                            {product.category}
                          </span>
                          <span>·</span>
                          <span>{product.brand}</span>
                        </div>
                      </div>
                      {/* Remove */}
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="shrink-0 rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                        aria-label={`Remove ${product.name} from cart`}
                      >
                        <Trash2 size={16} aria-hidden />
                      </button>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                      {/* Quantity controls */}
                      <div
                        className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-2 py-1"
                        role="group"
                        aria-label={`Quantity for ${product.name}`}
                      >
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          disabled={quantity <= 1}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-white hover:text-[#0756A8] disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} aria-hidden />
                        </button>
                        <span
                          className="w-6 text-center text-sm font-semibold text-[#062B57]"
                          aria-live="polite"
                          aria-label={`Quantity: ${quantity}`}
                        >
                          {quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          disabled={quantity >= 20}
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-white hover:text-[#0756A8] disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} aria-hidden />
                        </button>
                      </div>

                      {/* Item total */}
                      <div className="text-right">
                        <div className="font-bold text-[#0756A8]">
                          {formatPrice(product.price * quantity)}
                        </div>
                        {quantity > 1 && (
                          <div className="text-xs text-gray-400">
                            {formatPrice(product.price)} each
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order summary */}
          <aside
            aria-label="Order summary"
            className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
          >
            <h2 className="mb-5 text-lg font-bold text-[#062B57]">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>
                  Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})
                </span>
                <span className="font-medium text-gray-800">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="font-medium text-green-600">Free</span>
                ) : (
                  <span className="font-medium text-gray-800">
                    {formatPrice(shipping)}
                  </span>
                )}
              </div>

              {shipping > 0 && (
                <p className="text-xs text-gray-400">
                  Free shipping on orders over {formatPrice(shippingThreshold)}
                </p>
              )}

              <div className="flex justify-between text-gray-600">
                <span>Tax (8%)</span>
                <span className="font-medium text-gray-800">
                  ${tax.toFixed(2)}
                </span>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <div className="flex justify-between text-base font-bold text-[#062B57]">
                  <span>Total</span>
                  <span className="text-[#0756A8]">
                    {formatPrice(Math.ceil(orderTotal))}
                  </span>
                </div>
              </div>
            </div>

            <button
              className="mt-6 w-full rounded-xl bg-[#0756A8] py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#062B57] active:scale-[0.98]"
              aria-label="Proceed to checkout"
            >
              Proceed to Checkout
            </button>

            <Link
              href="/"
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
            >
              <ArrowLeft size={15} aria-hidden />
              Continue Shopping
            </Link>
          </aside>

        </div>
      </div>
    </div>
  );
}
