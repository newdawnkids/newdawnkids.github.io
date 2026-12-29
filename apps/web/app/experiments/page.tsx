import type { Metadata } from "next";
import { getPool } from "@/lib/db";
import Catalog, { type Filters } from "../Catalog";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "STEM experiments", description: "STEM experiments for children, parents and teachers." };

export default async function ExperimentsPage({ searchParams }: { searchParams: Promise<Filters> }) {
  const { rows } = await getPool().query(
    `SELECT c.id, c.slug, c.title, c.subject, c.age_group, c.seo_description
     FROM content_items c
     LEFT JOIN v_top_content v ON v.id = c.id
     WHERE c.kind = 'experiment'
     ORDER BY COALESCE(v.engagement_score, 0) DESC, c.title ASC`
  );
  return <Catalog title="STEM experiments" path="/experiments" items={rows} filters={await searchParams} />;
}
