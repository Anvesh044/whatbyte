import type { Product, FilterState } from "@/types";

/** Format a price number as a USD currency string. */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/** Clamp a number between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Filter a product list by the given FilterState. */
export function filterProducts(
  products: Product[],
  filters: FilterState
): Product[] {
  const { search, category, maxPrice } = filters;
  const query = search.trim().toLowerCase();

  return products.filter((product) => {
    const matchesSearch =
      query === "" ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query);

    const matchesCategory =
      !category || category === "All" || product.category === category;

    const matchesPrice = product.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });
}

/** Build URL search params from a FilterState. */
export function buildQueryString(filters: Partial<FilterState>): string {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.category && filters.category !== "All")
    params.set("category", filters.category);
  if (filters.maxPrice !== undefined) params.set("price", String(filters.maxPrice));
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

/** Parse URL search params into a FilterState. */
export function parseQueryString(
  searchParams: URLSearchParams,
  defaultMaxPrice: number
): FilterState {
  return {
    search: searchParams.get("search") ?? "",
    category: searchParams.get("category") ?? "All",
    maxPrice: Number(searchParams.get("price") ?? defaultMaxPrice),
  };
}

/** Render star rating as an array of values: 1 = full, 0.5 = half, 0 = empty. */
export function getRatingStars(rating: number): Array<"full" | "half" | "empty"> {
  const stars: Array<"full" | "half" | "empty"> = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push("full");
    } else if (rating >= i - 0.5) {
      stars.push("half");
    } else {
      stars.push("empty");
    }
  }
  return stars;
}

/** Safe localStorage read – returns null during SSR. */
export function localStorageGet(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Safe localStorage write – no-ops during SSR. */
export function localStorageSet(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, value);
  } catch {
    // Quota exceeded or private mode – silently ignore.
  }
}
