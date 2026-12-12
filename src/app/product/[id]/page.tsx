import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Tag, Package } from "lucide-react";
import { getProductById, products } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import RatingStars from "@/components/RatingStars";
import AddToCartSection from "@/components/AddToCartSection";

// Pre-generate all product pages at build time
export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) return { title: "Product Not Found | Whatbytes Store" };
  return {
    title: `${product.name} | Whatbytes Store`,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F5F8FC]">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#0756A8] transition-colors hover:text-[#062B57]"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to Products
          </Link>
        </nav>

        {/* Main product card */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
          <div className="grid grid-cols-1 gap-0 md:grid-cols-2">

            {/* Image */}
            <div className="relative min-h-72 overflow-hidden bg-gray-50 md:min-h-[480px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Info */}
            <div className="flex flex-col p-6 sm:p-8">
              {/* Category + brand badges */}
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0756A8]">
                  <Tag size={12} aria-hidden />
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                  <Package size={12} aria-hidden />
                  {product.brand}
                </span>
              </div>

              {/* Title */}
              <h1 className="mb-2 text-2xl font-bold text-[#062B57] sm:text-3xl">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="mb-4">
                <RatingStars
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                  size={18}
                />
              </div>

              {/* Price */}
              <div className="mb-4 text-3xl font-bold text-[#0756A8]">
                {formatPrice(product.price)}
              </div>

              {/* Description */}
              <p className="mb-6 text-sm leading-relaxed text-gray-600 sm:text-base">
                {product.description}
              </p>

              {/* In stock indicator */}
              <div className="mb-6">
                <span
                  className={[
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                    product.inStock
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "h-2 w-2 rounded-full",
                      product.inStock ? "bg-green-500" : "bg-red-500",
                    ].join(" ")}
                    aria-hidden
                  />
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              {/* Add to cart (client component) */}
              <div className="mt-auto">
                <AddToCartSection product={product} />
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
