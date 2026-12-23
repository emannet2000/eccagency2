import { NextResponse } from "next/server";
import { createInquiry } from "@/lib/db";
import { validateInquiry } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ errors: { form: "Invalid JSON body." } }, { status: 400 });
  }

  const { data, errors } = validateInquiry(body);
  if (!data) return NextResponse.json({ errors }, { status: 422 });

  try {
    const inquiry = createInquiry(data);
    return NextResponse.json({ ok: true, id: inquiry.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to create inquiry", error);
    return NextResponse.json(
      { errors: { form: "We could not send your message right now. Please try again." } },
      { status: 500 },
    );
  }
}
