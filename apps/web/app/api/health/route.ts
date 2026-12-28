import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ status: "ok", service: "wondernest-web", ts: new Date().toISOString() });
}
