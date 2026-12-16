import { NextResponse } from "next/server";
import { getSection, updateSection, updateCompany, getContent } from "@/lib/content";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const content = await getContent();
  return Object.keys(content).map((section) => ({ section }));
}

export async function GET(_request, { params }) {
  try {
    const { section } = await params;
    const data = await getSection(section);
    if (data === null) {
      return NextResponse.json({ error: "Section not found" }, { status: 404 });
    }
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load section" },
      { status: 500 },
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const authed = await isAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { section } = await params;
    const body = await request.json();

    if (section === "company") {
      const updated = await updateCompany(body);
      return NextResponse.json(updated);
    }

    const updated = await updateSection(section, body);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Failed to update section" },
      { status: 500 },
    );
  }
}
