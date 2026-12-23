import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteTestimonial, updateTestimonialStatus } from "@/lib/db";
import type { TestimonialStatus } from "@/lib/types";

export const runtime = "nodejs";

const STATUSES: TestimonialStatus[] = ["pending", "approved", "rejected"];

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
  if (!STATUSES.includes(body.status as TestimonialStatus)) {
    return NextResponse.json({ error: "Unknown status." }, { status: 422 });
  }
  const testimonial = updateTestimonialStatus(id, body.status as TestimonialStatus);
  if (!testimonial) return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
  return NextResponse.json({ testimonial });
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!Number.isInteger(id)) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const ok = deleteTestimonial(id);
  return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
}
