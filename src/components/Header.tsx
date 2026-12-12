
"use client";

import { Search, ShoppingCart, UserRound } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-[#0756a8] to-[#0860b5] text-white shadow-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-4">

        <Link href="/" className="text-3xl font-bold tracking-tight">
          Logo
        </Link>

        <div className="flex max-w-[500px] flex-1 items-center rounded-xl border border-white/40 bg-white/5 px-4 py-3">
          <Search size={20} />
          <input
            type="search"
            placeholder="Search for products..."
            className="ml-3 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/80"
          />
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="flex items-center gap-2 rounded-xl bg-[#062b57] px-5 py-3 font-semibold hover:bg-[#041e40]"
          >
            <ShoppingCart size={19} />
            <span className="hidden sm:inline">Cart</span>
          </Link>

          <button
            aria-label="Profile"
            className="rounded-full border border-white/40 p-3 hover:bg-white/10"
          >
            <UserRound size={20} />
          </button>
        </div>

      </div>
    </header>
  );
}
