import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  getAdminPasscode,
  safeEqual,
  usingDemoPasscode,
} from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ demo: usingDemoPasscode() });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const passcode =
    body && typeof body === "object" && typeof (body as Record<string, unknown>).passcode === "string"
      ? ((body as Record<string, unknown>).passcode as string)
      : "";

  if (!passcode || !safeEqual(passcode, getAdminPasscode())) {
    return NextResponse.json({ error: "That passcode is not correct." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && process.env.ALLOW_INSECURE_COOKIES !== "1",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
  return response;
}
