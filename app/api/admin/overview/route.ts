import { NextResponse } from "next/server";
import { isAdminAuthenticated, usingDemoPasscode } from "@/lib/auth";
import { getAdminOverview } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ...getAdminOverview(), demoPasscode: usingDemoPasscode() });
}
