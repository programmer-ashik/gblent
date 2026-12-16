import { NextResponse } from "next/server";
import { getContent } from "@/lib/content";

export const dynamic = "force-static";

export async function GET() {
  try {
    const content = await getContent();
    return NextResponse.json(content);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load content" },
      { status: 500 },
    );
  }
}
