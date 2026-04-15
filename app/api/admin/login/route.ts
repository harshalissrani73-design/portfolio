import { NextResponse } from "next/server";

import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  getAdminCookieOptions
} from "@/lib/admin-auth";
import { adminLoginSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const configuredPassword = process.env.ADMIN_PASSWORD;

    if (!configuredPassword) {
      return NextResponse.json(
        {
          success: false,
          error: "ADMIN_PASSWORD is not configured."
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const result = adminLoginSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error.issues[0]?.message ?? "Password is required."
        },
        { status: 400 }
      );
    }

    if (result.data.password !== configuredPassword) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid password."
        },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ success: true });
    const token = await createAdminSessionToken();

    response.cookies.set(ADMIN_SESSION_COOKIE, token, getAdminCookieOptions());

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unable to log in."
      },
      { status: 500 }
    );
  }
}
