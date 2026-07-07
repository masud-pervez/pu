import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ChevronRight, ArrowLeft, Target, Eye, Cpu, Users, Building, ShieldCheck, Mail, ArrowUpRight } from "lucide-react";

export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CompanyDetail({ params }: PageProps) {
  const { slug } = await params;

  // Fetch the company profile
  const company = await db.company.findUnique({
    where: { slug }
  });

  if (!company) {
    notFound();
  }

  // Fetch associated members, leaders, and projects
  const leaders = await db.leader.findMany({
    where: { companyId: company.id },
    orderBy: { hierarchyLevel: "asc" }
  });

  const members = await db.member.findMany({
    where: { companyId: company.id },
    orderBy: { name: "asc" }
  });

  const projects = await db.project.findMany({
    where: { companyId: company.id },
    orderBy: { name: "asc" }
  });

  const services = JSON.parse(company.services) as string[];
  const statistics = JSON.parse(company.statistics) as Record<string, string>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back to Directory link */}
      <div className="mb-8">
        <Link
          href="/companies"
          className="text-xs text-slate-400 hover:text-white inline-flex items-center group font-sans"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5 transform group-hover:-translate-x-0.5 transition-transform" />
          Back to Company Directory
        </Link>
      </div>

      {/* Company Hero Section */}
      <section className="glass-panel p-8 rounded-3xl mb-12 relative overflow-hidden border border-purple-500/10 shadow-[0_0_50px_rgba(124,58,237,0.02)]">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/10 via-cyan-900/5 to-transparent blur-md pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center space-x-5">
            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 flex-shrink-0">
              <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">
                Ecosystem Sister Company
              </span>
              <h1 className="font-display font-bold text-3xl text-white mt-1">{company.name}</h1>
              <p className="text-xs text-slate-400 font-sans mt-0.5">{company.industry} &bull; Founded {company.foundedYear}</p>
            </div>
          </div>

          <a
            href={company.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-xs font-semibold text-white shadow-lg transition-colors cursor-pointer"
          >
            Visit Corporate Website
            <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
          </a>
        </div>
      </section>

      {/* Overview, Mission, Vision, Services */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Left Column: Overview, Mission & Vision */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-4">
            <h2 className="font-display font-bold text-xl text-white">Company Overview</h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {company.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl border-l border-cyan-500/30">
              <div className="flex items-center space-x-2 text-cyan-400 mb-3">
                <Target className="w-4 h-4" />
                <h4 className="text-sm font-semibold">Mission Statement</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{company.mission}</p>
            </div>
            <div className="glass-panel p-6 rounded-2xl border-l border-purple-500/30">
              <div className="flex items-center space-x-2 text-purple-400 mb-3">
                <Eye className="w-4 h-4" />
                <h4 className="text-sm font-semibold">Vision Target</h4>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{company.vision}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Services & Statistics */}
        <div className="space-y-8">
          {/* Services list */}
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-display font-bold text-base text-white mb-4">Focus Focus Areas</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-xs text-slate-300 flex items-center bg-white/5 border border-white/5 p-2 rounded-lg font-sans">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 mr-2 flex-shrink-0" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Stats list */}
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-display font-bold text-base text-white mb-4">Performance Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(statistics).map(([key, value]) => (
                <div key={key} className="bg-slate-900/60 p-3 rounded-xl text-center border border-white/5">
                  <div className="text-[10px] text-slate-500 font-sans">{key}</div>
                  <div className="text-sm font-bold text-white mt-0.5">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Profile Row */}
      {leaders.length > 0 && (
        <section className="mb-12">
          <h2 className="font-display font-bold text-xl text-white mb-6">Company Leadership</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leaders.map((leader) => (
              <div key={leader.id} className="glass-panel p-6 rounded-2xl hover:border-white/10 transition-colors">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
                    <img src={leader.photo} alt={leader.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{leader.name}</h4>
                    <p className="text-xs text-purple-400 font-sans">{leader.position}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-sans">{leader.biography}</p>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                  <Link
                    href={`/leadership/${leader.slug}`}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center"
                  >
                    View Biography
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Team Members Directory List */}
      {members.length > 0 && (
        <section className="mb-12">
          <h2 className="font-display font-bold text-xl text-white mb-6">Team Members</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {members.map((member) => (
              <div key={member.id} className="glass-panel p-4 rounded-xl hover:border-white/10 transition-colors flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-white/10 mb-3">
                  <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-xs font-semibold text-white line-clamp-1">{member.name}</h4>
                <p className="text-[10px] text-slate-500 font-sans mt-0.5">{member.designation}</p>
                <p className="text-[9px] text-purple-400 font-sans mt-1 bg-white/5 px-2 py-0.5 rounded-full">{member.department}</p>
                <Link
                  href={`/members/${member.username}`}
                  className="text-[10px] font-semibold text-cyan-400 hover:underline mt-4 cursor-pointer"
                >
                  View Profile &rarr;
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Company Projects List */}
      {projects.length > 0 && (
        <section className="mb-12">
          <h2 className="font-display font-bold text-xl text-white mb-6">Key Projects & Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => {
              const tech = JSON.parse(project.technology) as string[];
              return (
                <div key={project.id} className="glass-panel p-6 rounded-2xl flex flex-col justify-between group hover:border-purple-500/20 transition-all">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">{project.category}</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        project.status === 'Live' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-purple-500/10 text-purple-400'
                      }`}>{project.status}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-white mt-3 group-hover:text-cyan-300 transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-xs text-slate-400 font-sans leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-4">
                      {tech.slice(0, 4).map((t) => (
                        <span key={t} className="text-[9px] text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center group/btn"
                    >
                      Inspect Project Details
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                    <span className="text-[10px] text-slate-500 font-sans">{project.timeline}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Footer Contact Call to Action */}
      <section className="glass-panel p-6 rounded-2xl text-center">
        <h3 className="text-sm font-semibold text-white">Have business or partnership inquiries for {company.name}?</h3>
        <p className="text-xs text-slate-400 mt-1 font-sans">Reach out directly to the company administration desk.</p>
        <div className="mt-4 flex items-center justify-center space-x-2">
          <Mail className="w-4 h-4 text-cyan-400" />
          <span className="text-xs text-slate-200 font-semibold">{company.contactEmail}</span>
        </div>
      </section>
    </div>
  );
}
