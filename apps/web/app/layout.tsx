import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://wondernestlearning.com"),
  title: { default: "WonderNest Learning: experiments and printables", template: "%s | WonderNest Learning" },
  description: "Hands-on STEM experiments and printable worksheets for children, parents and teachers.",
  openGraph: { type: "website", siteName: "WonderNest Learning" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="top">
          <Link href="/" className="brand">🪺 WonderNest</Link>
          <Link href="/printables">Printables</Link>
          <Link href="/experiments">Experiments</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
