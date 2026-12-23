import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteInquiry, updateInquiry } from "@/lib/db";
import type { InquiryRecord, InquiryStatus } from "@/lib/types";

export const runtime = "nodejs";

const STATUSES: InquiryStatus[] = ["new", "in_progress", "replied", "archived"];

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const id = Number(body.id);
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Missing id." }, { status: 400 });

  const updates: { status?: InquiryRecord["status"]; adminNotes?: string | null } = {};
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status as InquiryStatus)) {
      return NextResponse.json({ error: "Unknown status." }, { status: 422 });
    }
    updates.status = body.status as InquiryStatus;
  }
  if (body.adminNotes !== undefined) {
    updates.adminNotes =
      typeof body.adminNotes === "string" && body.adminNotes.trim() ? body.adminNotes.trim().slice(0, 2000) : null;
  }
  if (updates.status === undefined && updates.adminNotes === undefined) {
    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  }

  const inquiry = updateInquiry(id, updates);
  if (!inquiry) return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  return NextResponse.json({ inquiry });
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const ok = deleteInquiry(id);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}
