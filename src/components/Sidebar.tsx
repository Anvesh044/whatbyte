"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, MAX_PRICE } from "@/data/products";
import { formatPrice } from "@/lib/utils";

interface SidebarProps {
  selectedCategory: string;
  maxPrice: number;
  onCategoryChange: (category: string) => void;
  onMaxPriceChange: (price: number) => void;
  onMaxPriceCommit: (price: number) => void;
  onReset: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  selectedCategory,
  maxPrice,
  onCategoryChange,
  onMaxPriceChange,
  onMaxPriceCommit,
  onReset,
  isOpen,
  onClose,
}: SidebarProps) {
  const hasActiveFilters =
    (selectedCategory && selectedCategory !== "All") || maxPrice < MAX_PRICE;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}

      {/* Sidebar panel */}
      <aside
        aria-label="Product filters"
        className={[
          "fixed left-0 top-0 z-50 h-full w-72 overflow-y-auto bg-gradient-to-b from-[#062B57] to-[#0756A8] text-white shadow-2xl transition-transform duration-300 lg:static lg:z-auto lg:h-auto lg:w-64 lg:translate-x-0 lg:rounded-2xl lg:shadow-lg",
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="p-6">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={18} aria-hidden />
              <h2 className="text-lg font-bold">Filters</h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close filters"
              className="rounded-full p-1.5 hover:bg-white/10 lg:hidden"
            >
              <X size={18} aria-hidden />
            </button>
          </div>

          {/* Category */}
          <div className="mb-8">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-200">
              Category
            </h3>
            <ul className="space-y-1" role="list">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      onCategoryChange(cat);
                      onClose();
                    }}
                    className={[
                      "w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
                      selectedCategory === cat ||
                      (!selectedCategory && cat === "All")
                        ? "bg-white text-[#062B57]"
                        : "text-white hover:bg-white/10",
                    ].join(" ")}
                    aria-current={
                      selectedCategory === cat ||
                      (!selectedCategory && cat === "All")
                        ? "true"
                        : undefined
                    }
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price range */}
          <div className="mb-8">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-200">
                Max Price
              </h3>
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-sm font-semibold">
                {formatPrice(maxPrice)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={MAX_PRICE}
              step={10}
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              onMouseUp={(e) =>
                onMaxPriceCommit(Number((e.target as HTMLInputElement).value))
              }
              onTouchEnd={(e) =>
                onMaxPriceCommit(
                  Number((e.target as HTMLInputElement).value)
                )
              }
              className="w-full accent-white"
              aria-label={`Maximum price: ${formatPrice(maxPrice)}`}
            />
            <div className="mt-1 flex justify-between text-xs text-blue-200">
              <span>$0</span>
              <span>{formatPrice(MAX_PRICE)}</span>
            </div>
          </div>

          {/* Reset */}
          {hasActiveFilters && (
            <button
              onClick={() => {
                onReset();
                onClose();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/40 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10"
              aria-label="Reset all filters"
            >
              <X size={15} aria-hidden />
              Reset Filters
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
