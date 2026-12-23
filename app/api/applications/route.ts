import { NextResponse } from "next/server";
import { createApplication } from "@/lib/db";
import { validateApplication } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ errors: { form: "Invalid JSON body." } }, { status: 400 });
  }

  const { data, errors } = validateApplication(body);
  if (!data) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  try {
    const application = createApplication(data);
    return NextResponse.json(
      {
        reference: application.reference,
        application: {
          reference: application.reference,
          type: application.type,
          firstName: application.firstName,
          lastName: application.lastName,
          email: application.email,
          programFirst: application.programFirst,
          preferredSchool: application.preferredSchool,
          status: application.status,
          createdAt: application.createdAt,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to create application", error);
    return NextResponse.json(
      { errors: { form: "We could not save your application right now. Please try again." } },
      { status: 500 },
    );
  }
}
