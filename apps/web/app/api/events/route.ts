import { NextRequest, NextResponse } from "next/server";
import { getPool } from "@/lib/db";

const ALLOWED_EVENTS = new Set([
  "page_view", "experiment_view", "printable_view",
  "like", "dislike", "complete", "search", "signup",
  "checkout_start", "checkout_complete", "pdf_download"
]);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const eventName = typeof body?.event_name === "string" ? body.event_name : "";
    if (!ALLOWED_EVENTS.has(eventName)) {
      return NextResponse.json({ error: "Invalid event_name" }, { status: 400 });
    }

    const sessionId =
      typeof body?.session_id === "string" && body.session_id.trim()
        ? body.session_id.trim().slice(0, 128)
        : "anon-session";

    const itemId = typeof body?.item_id === "string" && body.item_id.trim() ? body.item_id.trim() : null;
    const searchQuery = typeof body?.search_query === "string" ? body.search_query.slice(0, 200) : null;
    const utmSource = typeof body?.utm_source === "string" ? body.utm_source.slice(0, 100) : null;
    const utmMedium = typeof body?.utm_medium === "string" ? body.utm_medium.slice(0, 100) : null;
    const utmCampaign = typeof body?.utm_campaign === "string" ? body.utm_campaign.slice(0, 100) : null;
    const referrer = typeof body?.referrer === "string" ? body.referrer.slice(0, 300) : null;
    const metadata = body?.metadata && typeof body.metadata === "object" ? body.metadata : {};

    const pool = getPool();

    let validItemId: string | null = null;
    if (itemId) {
      const found = await pool.query("SELECT id FROM content_items WHERE id = $1 LIMIT 1", [itemId]);
      if (found.rowCount && found.rowCount > 0) {
        validItemId = itemId;
      }
    }

    const result = await pool.query(
      `INSERT INTO analytics_events (
        session_id, event_name, item_id, search_query,
        utm_source, utm_medium, utm_campaign, referrer, metadata
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb)
      RETURNING id, event_name, item_id, created_at`,
      [
        sessionId,
        eventName,
        validItemId,
        searchQuery,
        utmSource,
        utmMedium,
        utmCampaign,
        referrer,
        JSON.stringify(metadata)
      ]
    );

    return NextResponse.json(
      { accepted: true, event: result.rows[0], matched_catalog_item: Boolean(validItemId) },
      { status: 202 }
    );
  } catch (err) {
    console.error("Failed to ingest analytics event:", err);
    return NextResponse.json({ error: "Database ingestion error" }, { status: 500 });
  }
}
