import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://wondernestlearning.com"),
  title: {
    default: "WonderNest Learning — Hands-On STEM Experiments & Printables",
    template: "%s | WonderNest Learning"
  },
  description:
    "Data-driven, personalized STEM experiments and printable worksheets for kids, parents, and teachers.",
  openGraph: {
    type: "website",
    siteName: "WonderNest Learning",
    title: "WonderNest Learning — STEM Experiments & Printables",
    description: "Learn differently. Create freely. Explore endlessly."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, sans-serif", background: "#faf6f0", color: "#2c3338" }}>
        {children}
      </body>
    </html>
  );
}
