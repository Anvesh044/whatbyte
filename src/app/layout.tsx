
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Whatbytes Store | Online Shopping",
  description:
    "Discover quality products at great prices with Whatbytes Store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
