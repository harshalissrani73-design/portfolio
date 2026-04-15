import { NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/db";
import { leadSchema } from "@/lib/validation";
import { Lead } from "@/models/Lead";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = leadSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed.",
          issues: result.error.issues.map((issue) => issue.message)
        },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const lead = await Lead.create(result.data);

    return NextResponse.json(
      {
        success: true,
        id: String(lead._id)
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Unable to store the lead."
      },
      { status: 500 }
    );
  }
}
