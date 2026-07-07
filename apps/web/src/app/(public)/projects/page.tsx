import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import { ChevronRight, Filter, Cpu, CheckCircle } from "lucide-react";

export const revalidate = 0;

interface PageProps {
  searchParams: Promise<{ cat?: string; status?: string }>;
}

export default async function ProjectsDirectory({ searchParams }: PageProps) {
  const { cat, status } = await searchParams;
  const activeCat = cat || "All";
  const activeStatus = status || "All";

  // Filter categories
  const categories = ["All", "Software Products", "Healthcare Projects", "Research Projects"];
  const statuses = ["All", "Live", "In Development", "Research", "Coming Soon"];

  // Query conditions
  const where: any = {};
  if (activeCat !== "All") where.category = activeCat;
  if (activeStatus !== "All") where.status = activeStatus;

  // Fetch projects from database
  const projects = await db.project.findMany({
    where,
    include: { company: true },
    orderBy: { name: "asc" }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">
          Ecosystem Output
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          Projects & Ventures
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Discover the technology systems, physical health platforms, and joint research applications developed by the Purrfect Universe concerns.
        </p>
      </div>

      {/* Filter Options */}
      <div className="glass-panel p-6 rounded-2xl mb-10 max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center space-x-2 text-slate-400">
          <Filter className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold uppercase tracking-wider font-sans">Filters</span>
        </div>
        
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c}
              href={`/projects?cat=${c}&status=${activeStatus}`}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                activeCat === c
                  ? "bg-purple-600 border-purple-500 text-white"
                  : "bg-white/5 border-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {c === "All" ? "All Categories" : c}
            </Link>
          ))}
        </div>

        {/* Status Tabs */}
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <Link
              key={s}
              href={`/projects?cat=${activeCat}&status=${s}`}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                activeStatus === s
                  ? "bg-cyan-600 border-cyan-500 text-white"
                  : "bg-white/5 border-white/5 text-slate-400 hover:text-white"
              }`}
            >
              {s === "All" ? "All Statuses" : s}
            </Link>
          ))}
        </div>
      </div>

      {/* Grid of Projects */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => {
            const tech = JSON.parse(project.technology) as string[];
            return (
              <div
                key={project.id}
                className="glass-panel p-6 sm:p-8 rounded-2xl flex flex-col justify-between group hover:border-purple-500/20 transition-all duration-300 shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest font-sans">
                      {project.category}
                    </span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      project.status === 'Live' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' :
                      project.status === 'In Development' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/10' :
                      'bg-slate-500/10 text-slate-400 border border-slate-500/10'
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mt-4 group-hover:text-cyan-300 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans mt-0.5">By {project.company.name}</p>
                  
                  <p className="mt-4 text-sm text-slate-300 leading-relaxed font-sans line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technology Chips */}
                  <div className="flex flex-wrap gap-1.5 mt-6">
                    {tech.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] text-slate-300 bg-white/5 border border-white/5 px-2.5 py-1 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-sans">Timeline: {project.timeline}</span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center group/btn cursor-pointer"
                  >
                    View Details
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 glass-panel rounded-2xl max-w-xl mx-auto">
          <p className="text-sm text-slate-500">No projects found matching the selected filters.</p>
        </div>
      )}
    </div>
  );
}
