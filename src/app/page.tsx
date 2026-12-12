"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { products, MAX_PRICE } from "@/data/products";
import { filterProducts, buildQueryString } from "@/lib/utils";
import Sidebar from "@/components/Sidebar";
import ProductGrid from "@/components/ProductGrid";

export default function HomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // These are derived directly from the URL — no local state needed.
  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "All";
  const urlMaxPrice = Number(searchParams.get("price") ?? MAX_PRICE);

  // Local state only for the price slider so dragging is smooth before committing to URL.
  const [sliderPrice, setSliderPrice] = useState(urlMaxPrice);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /** Commit a filter change to the URL. */
  const pushFilters = useCallback(
    (newCategory: string, newMaxPrice: number) => {
      const qs = buildQueryString({ search, category: newCategory, maxPrice: newMaxPrice });
      router.push(`/${qs}`);
    },
    [router, search]
  );

  const handleCategoryChange = useCallback(
    (cat: string) => pushFilters(cat, sliderPrice),
    [pushFilters, sliderPrice]
  );

  // On drag — update local slider state only (no URL push yet)
  const handleSliderChange = useCallback((price: number) => {
    setSliderPrice(price);
  }, []);

  // On drag end or blur — commit to URL
  const handleSliderCommit = useCallback(
    (price: number) => pushFilters(category, price),
    [pushFilters, category]
  );

  const handleReset = useCallback(() => {
    setSliderPrice(MAX_PRICE);
    router.push("/");
  }, [router]);

  // Filter using URL-committed price (not the in-drag slider value)
  const filtered = filterProducts(products, {
    search,
    category,
    maxPrice: urlMaxPrice,
  });

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">

        {/* Heading row */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#062B57] sm:text-3xl">
              All Products
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
              {search && (
                <span>
                  {" "}for{" "}
                  <span className="font-medium text-[#0756A8]">
                    &quot;{search}&quot;
                  </span>
                </span>
              )}
            </p>
          </div>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-[#0756A8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#062B57] lg:hidden"
            aria-label="Open filters"
            aria-expanded={sidebarOpen}
          >
            <SlidersHorizontal size={16} aria-hidden />
            Filters
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <Sidebar
            selectedCategory={category}
            maxPrice={sliderPrice}
            onCategoryChange={handleCategoryChange}
            onMaxPriceChange={handleSliderChange}
            onMaxPriceCommit={handleSliderCommit}
            onReset={handleReset}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Product grid */}
          <main className="min-w-0 flex-1">
            <ProductGrid products={filtered} searchQuery={search} />
          </main>
        </div>

      </div>
    </div>
  );
}
