import { NextResponse } from "next/server";
import { createTestimonial } from "@/lib/db";
import { validateTestimonial } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ errors: { form: "Invalid JSON body." } }, { status: 400 });
  }

  const { data, errors } = validateTestimonial(body);
  if (!data) return NextResponse.json({ errors }, { status: 422 });

  try {
    createTestimonial(data);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to create testimonial", error);
    return NextResponse.json(
      { errors: { form: "We could not submit your testimonial right now. Please try again." } },
      { status: 500 },
    );
  }
}
