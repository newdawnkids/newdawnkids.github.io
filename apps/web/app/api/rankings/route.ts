import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export async function GET(req: NextRequest) {
  const favParam = req.nextUrl.searchParams.get("subjects") || "";
  const favouriteSubjects = favParam
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  try {
    const pool = getPool();
    const { rows } = await pool.query(
      `SELECT id, slug, kind, title, subject, views, likes, dislikes, completions, downloads, engagement_score
       FROM v_top_content
       LIMIT 25`
    );

    const workerUrl = process.env.WORKER_URL || "http://stem-worker:8000";
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.WORKER_SHARED_TOKEN) {
      headers["X-Worker-Token"] = process.env.WORKER_SHARED_TOKEN;
    }

    const items = rows.map((r) => ({
      item_id: String(r.id),
      subject: String(r.subject),
      views: Number(r.views || 0),
      likes: Number(r.likes || 0),
      dislikes: Number(r.dislikes || 0),
      completions: Number(r.completions || 0),
      downloads: Number(r.downloads || 0)
    }));

    let ranked = items.map((i) => ({ item_id: i.item_id, subject: i.subject, score: 0 }));
    let workerUsed = false;

    try {
      const resp = await fetch(`${workerUrl}/v1/rank`, {
        method: "POST",
        headers,
        body: JSON.stringify({ favourite_subjects: favouriteSubjects, items }),
        signal: AbortSignal.timeout(3000)
      });
      if (resp.ok) {
        const data = await resp.json();
        ranked = data.ranked || ranked;
        workerUsed = true;
      }
    } catch {
      // Fallback to SQL engagement_score ordering if worker is unreachable
    }

    const byId = new Map(rows.map((r) => [String(r.id), r]));
    const enriched = ranked.map((r) => ({
      ...byId.get(r.item_id),
      worker_score: r.score
    }));

    return NextResponse.json({
      source: workerUsed ? "v_top_content+stem-worker" : "v_top_content_fallback",
      count: enriched.length,
      items: enriched
    });
  } catch (err) {
    console.error("Failed to compute rankings:", err);
    return NextResponse.json({ error: "Failed to load rankings" }, { status: 500 });
  }
}
