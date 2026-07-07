import React from "react";
import Link from "next/link";
import { getAdminSession } from "@/lib/session";
import { db } from "@/lib/db";
import { 
  Building, Users, Cpu, Milestone, 
  Newspaper, Briefcase, FileText, ArrowRight, ShieldCheck 
} from "lucide-react";

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) return null;

  // Fetch count stats
  const companiesCount = await db.company.count();
  const membersCount = await db.member.count();
  const projectsCount = await db.project.count();
  const articlesCount = await db.newsArticle.count();
  const jobsCount = await db.jobPost.count();
  const applicationsCount = await db.jobApplication.count();

  // Fetch recent job applications
  const recentApplications = await db.jobApplication.findMany({
    take: 5,
    include: { jobPost: { include: { company: true } } },
    orderBy: { createdAt: "desc" }
  });

  const cards = [
    { name: "Companies", count: companiesCount, href: "/admin/companies", color: "text-cyan-400", icon: <Building className="w-5 h-5" /> },
    { name: "Members", count: membersCount, href: "/admin/members", color: "text-purple-400", icon: <Users className="w-5 h-5" /> },
    { name: "Projects", count: projectsCount, href: "/admin/projects", color: "text-indigo-400", icon: <Cpu className="w-5 h-5" /> },
    { name: "Roadmap Phases", count: 4, href: "/admin/roadmap", color: "text-yellow-400", icon: <Milestone className="w-5 h-5" /> },
    { name: "News Articles", count: articlesCount, href: "/admin/news", color: "text-pink-400", icon: <Newspaper className="w-5 h-5" /> },
    { name: "Job Posts", count: jobsCount, href: "/admin/careers", color: "text-emerald-400", icon: <Briefcase className="w-5 h-5" /> }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden border border-purple-500/10">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/15 via-cyan-950/5 to-transparent blur-md pointer-events-none" />
        <div className="relative z-10">
          <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block font-sans">
            SYSTEM CONTROL ROOM
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
            Welcome, {session.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-2 font-sans max-w-xl">
            You are logged in as a <span className="text-purple-400 font-semibold">{session.role}</span>. Under our role policies, you can access and manage specific corporate assets.
          </p>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {cards.map((card) => (
          <div key={card.name} className="glass-panel p-5 rounded-xl flex items-center justify-between group hover:border-white/10 transition-colors">
            <div>
              <div className="text-xs text-slate-500 font-sans font-medium uppercase tracking-wider">{card.name}</div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">{card.count}</div>
              <Link href={card.href} className="text-[10px] font-semibold text-cyan-400 hover:text-cyan-300 mt-3 inline-flex items-center group/btn cursor-pointer">
                Manage
                <ArrowRight className="w-3 h-3 ml-0.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
              </Link>
            </div>
            <div className={`p-3 rounded-lg bg-white/5 ${card.color}`}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Candidate Applications (Dynamic dashboard content) */}
      <div className="grid grid-cols-1 gap-6">
        <div className="glass-panel p-6 rounded-xl space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-white flex items-center">
              <FileText className="w-5 h-5 text-purple-400 mr-2" />
              Recent Recruitment Submissions ({applicationsCount})
            </h2>
            <Link href="/admin/careers" className="text-xs font-semibold text-cyan-400 hover:underline flex items-center cursor-pointer font-sans">
              View All Applications
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          {recentApplications.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-white/5 font-sans">
                <thead>
                  <tr className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
                    <th className="pb-3">Candidate</th>
                    <th className="pb-3">Role Applied</th>
                    <th className="pb-3">Company</th>
                    <th className="pb-3">Submitted</th>
                    <th className="pb-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs text-slate-350">
                  {recentApplications.map((app) => (
                    <tr key={app.id}>
                      <td className="py-3.5">
                        <div className="font-semibold text-white">{app.fullName}</div>
                        <div className="text-[10px] text-slate-550">{app.email}</div>
                      </td>
                      <td className="py-3.5">{app.jobPost.position}</td>
                      <td className="py-3.5">
                        <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/5">
                          {app.jobPost.company.name}
                        </span>
                      </td>
                      <td className="py-3.5">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 text-right">
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-cyan-900/10 text-cyan-400 border border-cyan-500/10">
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-6 text-slate-550 text-xs font-sans">
              No recent candidate submissions recorded in the database.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
