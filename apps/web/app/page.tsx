import Link from "next/link";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "WonderNest Learning",
    description: "Personalized STEM experiments and printable worksheets for families and classrooms."
  };

  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: "3rem 1.25rem" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 style={{ fontSize: "2.4rem", marginBottom: "0.75rem" }}>WonderNest Learning</h1>
      <p style={{ fontSize: "1.15rem", color: "#4f5b62", maxWidth: 680 }}>
        Hybrid Next.js + FastAPI platform powered by PostgreSQL telemetry, SEO-first pages, and personalized recommendations.
      </p>
      <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem", flexWrap: "wrap" }}>
        <Link href="/api/health" style={{ padding: "0.65rem 1.2rem", background: "#4f6f51", color: "#fff", borderRadius: 999, textDecoration: "none", fontWeight: 700 }}>
          API Health Check
        </Link>
        <Link href="/sitemap.xml" style={{ padding: "0.65rem 1.2rem", background: "#fff", color: "#2c3338", border: "1px solid #cbd5e1", borderRadius: 999, textDecoration: "none", fontWeight: 700 }}>
          Dynamic Sitemap
        </Link>
      </div>
    </main>
  );
}
