import React from "react";
import { db } from "@/lib/db";
import { Sparkles, Award, ShieldCheck, HeartPulse, UserCheck, Milestone, Globe2, Briefcase } from "lucide-react";

export const revalidate = 0;

export default async function ImpactPage() {
  const companiesCount = await db.company.count();
  const membersCount = await db.member.count();
  const projectsCount = await db.project.count();

  const statistics = [
    { label: "Sister Companies", val: companiesCount.toString(), desc: "Operating in software, clinical diagnostics, and wellness automation.", icon: <Globe2 className="w-5 h-5 text-cyan-400" /> },
    { label: "Ecosystem Members", val: `${membersCount}+`, desc: "Engineers, manual therapists, managers, and designers.", icon: <UserCheck className="w-5 h-5 text-purple-400" /> },
    { label: "Products & Projects", val: `${projectsCount}+`, desc: "Live SaaS products, health portals, and diagnostic tools.", icon: <Milestone className="w-5 h-5 text-emerald-400" /> },
    { label: "Target Growth Reach", val: "Global", desc: "Targeting international markets and clinics by 2030.", icon: <Sparkles className="w-5 h-5 text-yellow-400" /> }
  ];

  const achievementList = [
    { title: "Ecosystem Architecture Award 2025", category: "Group Awards", desc: "Recognized for combining custom business automation tools with clinic workflows.", icon: <Award className="w-6 h-6 text-yellow-500" /> },
    { title: "Best Health-Tech Integration Q4 2025", category: "Product Milestones", desc: "Awarded to the joint Rehab Track application pilot project.", icon: <Award className="w-6 h-6 text-purple-400" /> },
    { title: "Standard Clinical Compliance Certificate", category: "Certifications", desc: "All Motion Mechanics hubs passed full clinical safety checks.", icon: <ShieldCheck className="w-6 h-6 text-emerald-400" /> },
    { title: "Tech Employer Talent Incubation 2024", category: "Team Achievements", desc: "Successfully trained and onboarded 50+ software developers.", icon: <Briefcase className="w-6 h-6 text-cyan-400" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">
          Corporate Achievements
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          Impact & Achievements
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Review the quantitative growth metrics, compliance certifications, and industry awards secured by our sister companies.
        </p>
      </div>

      {/* Metrics Dashboard */}
      <section className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statistics.map((stat) => (
            <div key={stat.label} className="glass-panel p-6 rounded-2xl flex flex-col justify-between hover:border-white/10 transition-colors">
              <div>
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6">
                  {stat.icon}
                </div>
                <div className="font-display text-4xl font-extrabold text-white">{stat.val}</div>
                <h4 className="text-sm font-semibold text-white mt-3">{stat.label}</h4>
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed font-sans">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Achievement Cards */}
      <section>
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-2xl text-white">Ecosystem Milestones</h2>
          <p className="text-xs text-slate-500 mt-2 font-sans">Corporate awards and certifications verified under group governance audit logs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {achievementList.map((ach) => (
            <div key={ach.title} className="glass-panel p-6 sm:p-8 rounded-2xl border-l border-yellow-500/30 flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                {ach.icon}
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block font-sans">
                  {ach.category}
                </span>
                <h3 className="font-display font-bold text-base text-white mt-1 leading-snug">
                  {ach.title}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed font-sans">
                  {ach.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
