import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { jobPostId, fullName, email, phone, coverLetter, resumeUrl } = body;

    // Validation
    if (!jobPostId || !fullName || !email || !phone || !coverLetter || !resumeUrl) {
      return NextResponse.json(
        { message: "All input fields are required." },
        { status: 400 }
      );
    }

    // Verify job post exists
    const jobPost = await db.jobPost.findUnique({
      where: { id: jobPostId }
    });

    if (!jobPost) {
      return NextResponse.json(
        { message: "Target job opening cannot be found." },
        { status: 404 }
      );
    }

    // Save candidate application
    const application = await db.jobApplication.create({
      data: {
        jobPostId,
        fullName,
        email,
        phone,
        coverLetter,
        resumeUrl,
        status: "Applied"
      }
    });

    return NextResponse.json(
      { success: true, applicationId: application.id },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("❌ Job Application Endpoint Error:", err);
    return NextResponse.json(
      { message: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
