import React from "react";
import { getAdminSession } from "@/lib/session";
import { db } from "@/lib/db";
import { Milestone, Info, ChevronRight, Award } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function AdminRoadmapPage() {
  const session = await getAdminSession();
  if (!session) return null;

  const phases = await db.roadmapPhase.findMany({
    orderBy: { phase: "asc" }
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Ecosystem Timeline & Roadmap</h1>
        <p className="text-xs text-slate-400 font-sans mt-1">
          Review, auditing, and status assignments of Vision 2030 development phases.
        </p>
      </div>

      {/* Policy */}
      <div className="glass-panel p-4 rounded-xl flex items-start space-x-3 border border-purple-500/10">
        <Info className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-slate-400 font-sans leading-relaxed">
          <span className="font-semibold text-white">Roadmap Policy: </span>
          Phase milestones are strictly locked and reviewed annually by the Ecosystem Governance Board. Changes require consensus boards approvals.
        </div>
      </div>

      {/* Roadmap table */}
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center">
          <Milestone className="w-5 h-5 text-purple-400 mr-2" />
          Roadmap Phases ({phases.length})
        </h3>

        <div className="overflow-x-auto font-sans text-xs">
          <table className="min-w-full divide-y divide-white/5">
            <thead>
              <tr className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
                <th className="pb-3">Phase Number</th>
                <th className="pb-3">Timeline Year</th>
                <th className="pb-3">Phase Title</th>
                <th className="pb-3">Description</th>
                <th className="pb-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-350">
              {phases.map((phase) => (
                <tr key={phase.id}>
                  <td className="py-3.5 text-purple-400 font-bold">Phase 0{phase.phase}</td>
                  <td className="py-3.5 font-semibold text-white">{phase.year}</td>
                  <td className="py-3.5 text-slate-200">{phase.title}</td>
                  <td className="py-3.5 max-w-sm truncate text-slate-400">{phase.description}</td>
                  <td className="py-3.5 text-right">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      phase.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' :
                      phase.status === 'In Progress' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/10' :
                      'bg-slate-500/10 text-slate-400 border border-slate-500/10'
                    }`}>
                      {phase.status}
                    </span>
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
