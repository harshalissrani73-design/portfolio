import { NextResponse } from "next/server";

import { recordPageVisit } from "@/lib/analytics";
import { analyticsVisitSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = analyticsVisitSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid analytics payload."
        },
        { status: 400 }
      );
    }

    await recordPageVisit(result.data.page);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to record the visit."
      },
      { status: 500 }
    );
  }
}
