import Link from "next/link";
import { Globe, ExternalLink, Mail, Share2, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#062B57] text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">

          {/* Brand */}
          <div>
            <h2 className="mb-3 text-xl font-bold">
              <span className="text-blue-300">What</span>
              <span className="text-white">bytes</span>
              <span className="ml-1 text-blue-300">Store</span>
            </h2>
            <p className="text-sm leading-relaxed text-blue-100">
              Discover quality products at great prices. Your one-stop
              destination for electronics, clothing, accessories, and more.
            </p>
            <p className="mt-6 text-sm text-blue-200">
              © 2026 Whatbytes Store. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4 text-base font-semibold uppercase tracking-wider text-blue-300">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5 text-sm text-blue-100">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="transition-colors hover:text-white">
                    Shopping Cart
                  </Link>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contact@whatbytes.com"
                    className="transition-colors hover:text-white"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-base font-semibold uppercase tracking-wider text-blue-300">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Website"
                className="rounded-full bg-blue-700 p-2.5 transition-colors hover:bg-blue-500"
              >
                <Globe size={18} aria-hidden />
              </a>
              <a
                href="#"
                aria-label="Share"
                className="rounded-full bg-blue-700 p-2.5 transition-colors hover:bg-blue-500"
              >
                <Share2 size={18} aria-hidden />
              </a>
              <a
                href="#"
                aria-label="Community"
                className="rounded-full bg-blue-700 p-2.5 transition-colors hover:bg-blue-500"
              >
                <MessageCircle size={18} aria-hidden />
              </a>
              <a
                href="#"
                aria-label="External links"
                className="rounded-full bg-blue-700 p-2.5 transition-colors hover:bg-blue-500"
              >
                <ExternalLink size={18} aria-hidden />
              </a>
              <a
                href="mailto:contact@whatbytes.com"
                aria-label="Email"
                className="rounded-full bg-blue-700 p-2.5 transition-colors hover:bg-blue-500"
              >
                <Mail size={18} aria-hidden />
              </a>
            </div>
            <p className="mt-5 text-sm text-blue-100">
              Built with Next.js &amp; Tailwind CSS.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
