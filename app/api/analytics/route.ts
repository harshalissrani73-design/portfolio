import { NextRequest, NextResponse } from "next/server";

import { getAnalyticsSummary } from "@/lib/analytics";
import { isAdminRequest } from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json(
      {
        error: "Unauthorized."
      },
      { status: 401 }
    );
  }

  try {
    const summary = await getAnalyticsSummary();
    return NextResponse.json(summary);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to load analytics."
      },
      { status: 500 }
    );
  }
}
