import { NextResponse } from "next/server";
import {
  getAdminPassword,
  createSessionCookie,
  clearSessionCookie,
  isAuthenticated,
} from "@/lib/auth";

export const dynamic = "force-static";

export async function POST(request) {
  try {
    const { password } = await request.json();
    if (password !== getAdminPassword()) {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    }

    const response = NextResponse.json({ success: true });
    response.cookies.set(createSessionCookie());
    return response;
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(clearSessionCookie());
  return response;
}

export async function GET() {
  const authed = await isAuthenticated();
  return NextResponse.json({ authenticated: authed });
}
