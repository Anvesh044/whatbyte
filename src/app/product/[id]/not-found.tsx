import Link from "next/link";
import { PackageSearch } from "lucide-react";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <PackageSearch size={72} className="mb-4 text-gray-300" aria-hidden />
      <h1 className="mb-2 text-3xl font-bold text-[#062B57]">
        Product Not Found
      </h1>
      <p className="mb-6 max-w-sm text-gray-500">
        The product you&apos;re looking for doesn&apos;t exist or may have been
        removed.
      </p>
      <Link
        href="/"
        className="rounded-xl bg-[#0756A8] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#062B57]"
      >
        Back to Shop
      </Link>
    </div>
  );
}
