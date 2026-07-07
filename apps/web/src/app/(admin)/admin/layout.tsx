import React from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/session";
import { db } from "@/lib/db";
import { 
  Building, Users, ShieldAlert, Cpu, 
  Milestone, Newspaper, Briefcase, 
  LogOut, LayoutDashboard, ShieldCheck 
} from "lucide-react";
import LogoutButton from "./LogoutButton";

export const revalidate = 0;

export default async function AdminLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  // Get assigned company name if restricted Company Admin
  let companyName = "";
  if (session.companyId) {
    const comp = await db.company.findUnique({ where: { id: session.companyId } });
    if (comp) companyName = comp.name;
  }

  const sidebarLinks = [
    { name: "Overview", href: "/admin", icon: <LayoutDashboard className="w-4.5 h-4.5" /> },
    { name: "Companies", href: "/admin/companies", icon: <Building className="w-4.5 h-4.5" /> },
    { name: "Members", href: "/admin/members", icon: <Users className="w-4.5 h-4.5" /> },
    { name: "Leadership", href: "/admin/leadership", icon: <ShieldAlert className="w-4.5 h-4.5" /> },
    { name: "Projects", href: "/admin/projects", icon: <Cpu className="w-4.5 h-4.5" /> },
    { name: "Roadmap", href: "/admin/roadmap", icon: <Milestone className="w-4.5 h-4.5" /> },
    { name: "Newsroom", href: "/admin/news", icon: <Newspaper className="w-4.5 h-4.5" /> },
    { name: "Careers & Apps", href: "/admin/careers", icon: <Briefcase className="w-4.5 h-4.5" /> }
  ];

  return (
    <div className="min-h-screen bg-[#02000c] text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar Panel */}
      <aside className="w-full md:w-64 bg-[#030014] border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between flex-shrink-0">
        <div className="p-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center">
              <ShieldCheck className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-display font-bold text-base text-white">
              Universe <span className="text-cyan-400">Admin</span>
            </span>
          </Link>
          
          {/* Active Staff profile */}
          <div className="mt-6 p-3 bg-white/5 rounded-xl border border-white/5">
            <div className="text-xs font-semibold text-white truncate">{session.name}</div>
            <div className="text-[10px] text-purple-400 font-medium mt-0.5">{session.role}</div>
            {companyName && (
              <div className="text-[9px] text-slate-550 font-sans truncate mt-1">
                Scope: {companyName}
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="mt-8 space-y-1">
            {sidebarLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Logout button component */}
        <div className="p-6 border-t border-white/5">
          <LogoutButton />
        </div>
      </aside>

      {/* Main dashboard content area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
