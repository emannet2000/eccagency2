import { NextResponse } from "next/server";
import { addSubscriber } from "@/lib/db";
import { validateSubscription } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ errors: { form: "Invalid JSON body." } }, { status: 400 });
  }

  const { email, errors } = validateSubscription(body);
  if (!email) return NextResponse.json({ errors }, { status: 422 });

  try {
    const source =
      body && typeof body === "object" && typeof (body as Record<string, unknown>).source === "string"
        ? ((body as Record<string, unknown>).source as string).slice(0, 40)
        : null;
    const { created } = addSubscriber(email, source);
    return NextResponse.json({ ok: true, created }, { status: created ? 201 : 200 });
  } catch (error) {
    console.error("Failed to subscribe", error);
    return NextResponse.json(
      { errors: { form: "We could not add your email right now. Please try again." } },
      { status: 500 },
    );
  }
}
