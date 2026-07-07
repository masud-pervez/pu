import React from "react";
import { getAdminSession } from "@/lib/session";
import { db } from "@/lib/db";
import { ShieldCheck, Info, Award } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function AdminLeadershipPage() {
  const session = await getAdminSession();
  if (!session) return null;

  const leaders = await db.leader.findMany({
    include: { company: true },
    orderBy: { hierarchyLevel: "asc" }
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Group Executive Hierarchy</h1>
        <p className="text-xs text-slate-400 font-sans mt-1">
          Review hierarchy levels, vision targets, and board assignments of ecosystem leaders.
        </p>
      </div>

      {/* Policy */}
      <div className="glass-panel p-4 rounded-xl flex items-start space-x-3 border border-purple-500/10">
        <Info className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-slate-400 font-sans leading-relaxed">
          <span className="font-semibold text-white">Board Governance Policy: </span>
          Executive level updates, chair changes, and board seats are controlled under strict compliance laws. Changes can only be dispatched by the Ecosystem Chairman office with full notarization.
        </div>
      </div>

      {/* Leadership Table */}
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center">
          <ShieldCheck className="w-5 h-5 text-purple-400 mr-2" />
          Active Executives ({leaders.length})
        </h3>

        <div className="overflow-x-auto font-sans text-xs">
          <table className="min-w-full divide-y divide-white/5">
            <thead>
              <tr className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
                <th className="pb-3">Executive</th>
                <th className="pb-3">Designation</th>
                <th className="pb-3">Assigned Scope</th>
                <th className="pb-3">Hierarchy Level</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-350">
              {leaders.map((leader) => (
                <tr key={leader.id}>
                  <td className="py-3.5 flex items-center space-x-3">
                    <img src={leader.photo} alt={leader.name} className="w-8 h-8 rounded-full object-cover border border-white/10" />
                    <div className="font-semibold text-white">{leader.name}</div>
                  </td>
                  <td className="py-3.5">{leader.position}</td>
                  <td className="py-3.5">
                    <span className="text-[10px] bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                      {leader.company ? leader.company.name : "Group Level"}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className="text-[10px] text-cyan-400 font-bold">Level 0{leader.hierarchyLevel}</span>
                  </td>
                  <td className="py-3.5 text-right">
                    <Link
                      href={`/leadership/${leader.slug}`}
                      className="text-cyan-400 hover:underline text-[10px] font-semibold cursor-pointer"
                    >
                      Biography &rarr;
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
