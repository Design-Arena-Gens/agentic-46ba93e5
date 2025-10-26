import { NextResponse } from "next/server";

const requiredFields = ["name", "email", "topic", "message"] as const;

type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  topic: string;
  message: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    for (const field of requiredFields) {
      if (!body[field] || String(body[field]).trim() === "") {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
