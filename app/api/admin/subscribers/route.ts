import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteSubscriber } from "@/lib/db";

export const runtime = "nodejs";

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const ok = deleteSubscriber(id);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}
