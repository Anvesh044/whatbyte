import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Whatbytes Store | Online Shopping",
  description:
    "Discover quality products at great prices. Shop electronics, clothing, accessories, and more at Whatbytes Store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <CartProvider>
          {/* Suspense is required by Next.js when useSearchParams is used in a subtree */}
          <Suspense fallback={null}>
            <Header />
          </Suspense>
          <main className="flex-1">
            <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center text-gray-400">Loading…</div>}>
              {children}
            </Suspense>
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
