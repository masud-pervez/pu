import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/session";

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ message: "Unauthorized staff login required." }, { status: 401 });
    }

    // Role check: Only Super Admin and Content Manager are allowed
    const hasAccess = ["Super Admin", "Content Manager"].includes(session.role);
    if (!hasAccess) {
      return NextResponse.json(
        { message: "Access denied. You do not have permission to publish articles." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { title, category, featuredImage, author, readingTime, content } = body;

    if (!title || !category || !featuredImage || !author || !readingTime || !content) {
      return NextResponse.json({ message: "All parameters are required." }, { status: 400 });
    }

    // Simple slug generator
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_]+/g, "-")
      .replace(/^-+|-+$/g, "");

    // Verify slug uniqueness
    const existing = await db.newsArticle.findUnique({
      where: { slug }
    });

    const finalSlug = existing ? `${slug}-${Date.now().toString().slice(-4)}` : slug;

    // Create article in DB
    const newArticle = await db.newsArticle.create({
      data: {
        title,
        slug: finalSlug,
        category,
        featuredImage,
        author,
        readingTime,
        content,
        seoMetadata: JSON.stringify({
          title: `${title} | Purrfect Universe Newsroom`,
          description: content.slice(0, 150)
        })
      }
    });

    return NextResponse.json({ success: true, article: newArticle }, { status: 201 });
  } catch (err: any) {
    console.error("❌ Admin News API error:", err);
    return NextResponse.json({ message: "Internal server error occurred." }, { status: 500 });
  }
}
