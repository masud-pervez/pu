import React from "react";
import { getAdminSession } from "@/lib/session";
import { db } from "@/lib/db";
import { Cpu, Info, ChevronRight, Award } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function AdminProjectsPage() {
  const session = await getAdminSession();
  if (!session) return null;

  const projects = await db.project.findMany({
    include: { company: true },
    orderBy: { name: "asc" }
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Ecosystem Projects Registry</h1>
        <p className="text-xs text-slate-400 font-sans mt-1">
          Auditing active SaaS products, clinical tools, and research ventures.
        </p>
      </div>

      {/* Policy */}
      <div className="glass-panel p-4 rounded-xl flex items-start space-x-3 border border-purple-500/10">
        <Info className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-slate-400 font-sans leading-relaxed">
          <span className="font-semibold text-white">Project Registry Policy: </span>
          SaaS and health diagnostics project listings are synchronized with git branch releases and clinical deployment codes. Form modifications require engineering clearances.
        </div>
      </div>

      {/* Projects table */}
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center">
          <Cpu className="w-5 h-5 text-purple-400 mr-2" />
          Active Projects ({projects.length})
        </h3>

        <div className="overflow-x-auto font-sans text-xs">
          <table className="min-w-full divide-y divide-white/5">
            <thead>
              <tr className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
                <th className="pb-3">Project Product Name</th>
                <th className="pb-3">Company Scope</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Timeline</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-350">
              {projects.map((project) => (
                <tr key={project.id}>
                  <td className="py-3.5 font-semibold text-white">{project.name}</td>
                  <td className="py-3.5">
                    <span className="text-[10px] bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                      {project.company.name}
                    </span>
                  </td>
                  <td className="py-3.5 text-purple-400">{project.category}</td>
                  <td className="py-3.5">{project.timeline}</td>
                  <td className="py-3.5">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      project.status === 'Live' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' : 'bg-purple-500/10 text-purple-400 border border-purple-500/10'
                    }`}>
                      {project.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-cyan-400 hover:underline text-[10px] font-semibold cursor-pointer"
                    >
                      Inspect &rarr;
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
