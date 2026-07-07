import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/session";

export async function POST(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ message: "Unauthorized staff login required." }, { status: 401 });
    }

    // Role check: Only Super Admin and HR Manager are allowed
    const hasAccess = ["Super Admin", "HR Manager"].includes(session.role);
    if (!hasAccess) {
      return NextResponse.json(
        { message: "Access denied. You do not have permission to publish jobs." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { 
      position, department, companyId, location, 
      employmentType, experience, responsibilities, requirements, benefits 
    } = body;

    if (
      !position || !department || !companyId || !location || 
      !employmentType || !experience || !responsibilities || !requirements || !benefits
    ) {
      return NextResponse.json({ message: "All parameters are required." }, { status: 400 });
    }

    // Create record in DB
    const newJob = await db.jobPost.create({
      data: {
        position,
        department,
        companyId,
        location,
        employmentType,
        experience,
        responsibilities: JSON.stringify(responsibilities),
        requirements: JSON.stringify(requirements),
        benefits: JSON.stringify(benefits),
        status: "Active"
      }
    });

    return NextResponse.json({ success: true, job: newJob }, { status: 201 });
  } catch (err: any) {
    console.error("❌ Admin Careers API error:", err);
    return NextResponse.json({ message: "Internal server error occurred." }, { status: 500 });
  }
}
