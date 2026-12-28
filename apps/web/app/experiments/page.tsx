import type { Metadata } from "next";
import Link from "next/link";
import { getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "STEM Experiments Catalog",
  description: "Data-ranked hands-on STEM experiments for kids, parents, and teachers."
};

export default async function ExperimentsPage() {
  const pool = getPool();
  const { rows } = await pool.query(
    `SELECT c.id, c.slug, c.title, c.subject, c.age_group, c.difficulty, c.seo_description,
            COALESCE(v.engagement_score, 0) AS engagement_score
     FROM content_items c
     LEFT JOIN v_top_content v ON v.id = c.id
     WHERE c.kind = 'experiment'
     ORDER BY engagement_score DESC, c.title ASC`
  );

  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: "2.5rem 1.25rem" }}>
      <Link href="/" style={{ color: "#4f6f51", fontWeight: 700, textDecoration: "none" }}>← Back to WonderNest</Link>
      <h1 style={{ fontSize: "2rem", marginTop: "0.75rem" }}>STEM Experiments (Data-Ranked)</h1>
      <p style={{ color: "#4f5b62" }}>Ordered live from PostgreSQL telemetry (<code>v_top_content</code>).</p>
      <div style={{ display: "grid", gap: "0.75rem", marginTop: "1.25rem" }}>
        {rows.map((r) => (
          <article key={r.id} style={{ background: "#fff", padding: "1rem", borderRadius: 12, border: "1px solid #e2e8e2" }}>
            <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#4f6f51" }}>
              {r.subject} • {r.age_group} • {r.difficulty || "Easy"} • Score: {r.engagement_score}
            </div>
            <h2 style={{ margin: "0.25rem 0", fontSize: "1.15rem" }}>{r.title}</h2>
            <p style={{ margin: 0, color: "#4f5b62", fontSize: "0.95rem" }}>{r.seo_description}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
