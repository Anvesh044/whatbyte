
import Link from "next/link";
import { Globe, Camera, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#062b57] text-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 py-10 sm:grid-cols-3">

        {/* Brand Section */}
        <div>
          <h3 className="mb-4 text-xl font-bold">
            Whatbytes Store
          </h3>

          <p className="text-sm text-blue-100">
            Discover products you'll love.
          </p>

          <p className="mt-8 text-sm text-blue-100">
            © 2026 Whatbytes Store. All rights reserved.
          </p>
        </div>

        {/* About Section */}
        <div>
          <h3 className="mb-4 text-xl font-bold">
            About Us
          </h3>

          <div className="flex flex-col gap-3 text-sm text-blue-100">
            <Link
              href="/"
              className="transition-colors hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/"
              className="transition-colors hover:text-white"
            >
              About Us
            </Link>

            <a
              href="mailto:contact@whatbytes.com"
              className="transition-colors hover:text-white"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Social Links Section */}
        <div>
          <h3 className="mb-4 text-xl font-bold">
            Follow Us
          </h3>

          <div className="flex items-center gap-4">

            <a
              href="#"
              aria-label="Website"
              className="rounded-full bg-blue-600 p-2 transition-colors hover:bg-blue-500"
            >
              <Globe size={20} />
            </a>

            <a
              href="#"
              aria-label="Instagram"
              className="rounded-full bg-blue-600 p-2 transition-colors hover:bg-blue-500"
            >
              <Camera size={20} />
            </a>

            <a
              href="mailto:contact@whatbytes.com"
              aria-label="Email"
              className="rounded-full bg-blue-600 p-2 transition-colors hover:bg-blue-500"
            >
              <Mail size={20} />
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
}
