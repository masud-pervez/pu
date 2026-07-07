import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/session";

export async function PUT(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ message: "Unauthorized staff login required." }, { status: 401 });
    }

    const body = await req.json();
    const { id, description, websiteUrl, contactEmail } = body;

    if (!id || !description || !websiteUrl || !contactEmail) {
      return NextResponse.json({ message: "All parameters are required." }, { status: 400 });
    }

    // Role check: Only Super Admin and Company Admin are allowed
    const isSuper = session.role === "Super Admin";
    const isCompanyAdmin = session.role === "Company Admin" && session.companyId === id;

    if (!isSuper && !isCompanyAdmin) {
      return NextResponse.json(
        { message: "Access denied. You do not have permission to modify this company." },
        { status: 403 }
      );
    }

    // Update DB
    const updated = await db.company.update({
      where: { id },
      data: {
        description,
        websiteUrl,
        contactEmail
      }
    });

    return NextResponse.json({ success: true, company: updated });
  } catch (err: any) {
    console.error("❌ Admin Companies API error:", err);
    return NextResponse.json({ message: "Internal server error occurred." }, { status: 500 });
  }
}
