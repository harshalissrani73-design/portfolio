import { NextRequest, NextResponse } from "next/server";

import { isAdminRequest } from "@/lib/admin-auth";
import { connectToDatabase } from "@/lib/db";
import { Lead } from "@/models/Lead";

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
    await connectToDatabase();

    const leads = await Lead.find()
      .sort({ createdAt: -1 })
      .lean()
      .then((items) =>
        items.map((item) => ({
          _id: String(item._id),
          name: item.name,
          email: item.email,
          message: item.message,
          source: item.source,
          createdAt: item.createdAt.toISOString()
        }))
      );

    return NextResponse.json({ leads });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to load leads."
      },
      { status: 500 }
    );
  }
}
