"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import RatingStars from "./RatingStars";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, items } = useCart();
  const [added, setAdded] = useState(false);

  const inCart = items.some((i) => i.product.id === product.id);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault(); // Prevent Link navigation
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      {/* Image */}
      <Link
        href={`/product/${product.id}`}
        className="relative block h-52 overflow-hidden bg-gray-50"
        aria-label={`View ${product.name} details`}
        tabIndex={-1}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          priority={product.id <= 3}
        />
        {/* Category badge */}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-[#062B57] shadow-sm">
          {product.category}
        </span>
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col p-4">
        <Link
          href={`/product/${product.id}`}
          className="mb-1 font-semibold text-[#062B57] transition-colors hover:text-[#0756A8]"
        >
          {product.name}
        </Link>

        <p className="mb-2 text-xs text-gray-400">{product.brand}</p>

        <div className="mb-3">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        {/* Price + Add to Cart */}
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-[#0756A8]">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleAddToCart}
            className={[
              "flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-white transition-all duration-200",
              added
                ? "bg-green-500 hover:bg-green-600"
                : "bg-[#0756A8] hover:bg-[#062B57]",
            ].join(" ")}
            aria-label={
              added
                ? `${product.name} added to cart`
                : `Add ${product.name} to cart`
            }
          >
            {added ? (
              <>
                <Check size={15} aria-hidden />
                Added{inCart ? "" : ""}
              </>
            ) : (
              <>
                <ShoppingCart size={15} aria-hidden />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
