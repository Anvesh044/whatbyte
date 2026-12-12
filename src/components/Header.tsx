"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ShoppingCart, UserRound } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCallback } from "react";

export default function Header() {
  const { totalItems } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentSearch = searchParams.get("search") ?? "";

  const handleSearch = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value.trim()) {
        params.set("search", value.trim());
      } else {
        params.delete("search");
      }
      router.push(`/?${params.toString()}`);
    },
    [router, searchParams]
  );

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#062B57] to-[#0756A8] shadow-lg">
      <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 py-3 sm:gap-6 sm:px-6">

        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 text-xl font-bold tracking-tight text-white sm:text-2xl"
          aria-label="Whatbytes Store home"
        >
          <span className="text-blue-200">What</span>
          <span className="text-white">bytes</span>
        </Link>

        {/* Search bar — use key to reset input when navigating away and back */}
        <div className="flex flex-1 items-center rounded-xl border border-white/30 bg-white/10 px-3 py-2 transition-colors focus-within:border-white/60 focus-within:bg-white/15 sm:px-4 sm:py-2.5">
          <Search size={18} className="shrink-0 text-white/70" aria-hidden />
          <label htmlFor="header-search" className="sr-only">
            Search products
          </label>
          <input
            id="header-search"
            key={currentSearch}
            type="search"
            defaultValue={currentSearch}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search for products…"
            className="ml-2 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/60"
            autoComplete="off"
          />
        </div>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Cart */}
          <Link
            href="/cart"
            aria-label={`Shopping cart, ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
            className="relative flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20 sm:px-4 sm:py-2.5"
          >
            <ShoppingCart size={19} aria-hidden />
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Link>

          {/* Profile */}
          <button
            aria-label="User profile"
            className="rounded-full border border-white/30 p-2 text-white transition-colors hover:bg-white/10"
          >
            <UserRound size={19} aria-hidden />
          </button>
        </div>

      </div>
    </header>
  );
}
