import { cookies } from "next/headers";

export interface AdminSession {
  id: string;
  name: string;
  email: string;
  role: string;
  companyId: string | null;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("admin_session");
    if (!sessionCookie) return null;

    const raw = Buffer.from(sessionCookie.value, "base64").toString("utf-8");
    const session = JSON.parse(raw) as AdminSession;
    return session;
  } catch (e) {
    return null;
  }
}

export async function setAdminSession(session: AdminSession) {
  const cookieStore = await cookies();
  const val = Buffer.from(JSON.stringify(session)).toString("base64");
  
  cookieStore.set("admin_session", val, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 1 day
    path: "/"
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
}
