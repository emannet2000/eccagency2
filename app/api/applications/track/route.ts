import { NextResponse } from "next/server";
import { trackApplication } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const reference = (searchParams.get("reference") || "").trim();
  const email = (searchParams.get("email") || "").trim();

  if (!reference || !email) {
    return NextResponse.json(
      { errors: { form: "Enter both your reference number and the email you applied with." } },
      { status: 400 },
    );
  }

  const application = trackApplication(reference, email);
  if (!application) {
    return NextResponse.json(
      {
        errors: {
          form: "We couldn't find an application matching that reference and email. Check for typos or contact our office.",
        },
      },
      { status: 404 },
    );
  }

  return NextResponse.json({ application });
}
