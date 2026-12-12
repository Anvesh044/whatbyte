import { PackageSearch } from "lucide-react";
import type { Product } from "@/types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  searchQuery: string;
}

export default function ProductGrid({ products, searchQuery }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-white py-20 text-center">
        <PackageSearch size={56} className="mb-4 text-gray-300" aria-hidden />
        <h3 className="mb-2 text-lg font-semibold text-gray-700">
          No products found
        </h3>
        <p className="max-w-xs text-sm text-gray-500">
          {searchQuery
            ? `No results for "${searchQuery}". Try adjusting your search or filters.`
            : "No products match your current filters. Try resetting them."}
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
      role="list"
      aria-label={`${products.length} product${products.length !== 1 ? "s" : ""}`}
    >
      {products.map((product) => (
        <div key={product.id} role="listitem">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
