import React from "react";
import Link from "next/link";
import { getAdminSession } from "@/lib/session";
import { db } from "@/lib/db";
import { Users, Info, ShieldAlert } from "lucide-react";

export const revalidate = 0;

export default async function AdminMembersPage() {
  const session = await getAdminSession();
  if (!session) return null;

  const members = await db.member.findMany({
    include: { company: true },
    orderBy: { name: "asc" }
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Members Ecosystem Registry</h1>
        <p className="text-xs text-slate-400 font-sans mt-1">
          Review, auditing, and assignment parameters of all group developers, designers, and therapists.
        </p>
      </div>

      {/* Info card */}
      <div className="glass-panel p-4 rounded-xl flex items-start space-x-3 border border-purple-500/10">
        <Info className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-slate-400 font-sans leading-relaxed">
          <span className="font-semibold text-white">Registry Policies: </span>
          Member profile details and credentials are automatically synchronized with their personal accounts. Staff profile writes are locked under Super Admin parameters or require direct SSO authorization from individual profile owners.
        </div>
      </div>

      {/* Members table */}
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center">
          <Users className="w-5 h-5 text-purple-400 mr-2" />
          Active Directory ({members.length})
        </h3>

        <div className="overflow-x-auto font-sans text-xs">
          <table className="min-w-full divide-y divide-white/5">
            <thead>
              <tr className="text-left text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
                <th className="pb-3">Photo & Name</th>
                <th className="pb-3">Designation</th>
                <th className="pb-3">Company</th>
                <th className="pb-3">Department</th>
                <th className="pb-3 text-right">Access Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {members.map((member) => (
                <tr key={member.id} className="hover:bg-white/2">
                  <td className="py-3 flex items-center space-x-3">
                    <img src={member.photo} alt={member.name} className="w-8 h-8 rounded-full object-cover border border-white/10" />
                    <div>
                      <div className="font-semibold text-white">{member.name}</div>
                      <div className="text-[10px] text-slate-550">@{member.username}</div>
                    </div>
                  </td>
                  <td className="py-3">{member.designation}</td>
                  <td className="py-3">
                    <span className="text-[10px] bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                      {member.company.name}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className="text-[10px] text-purple-400 font-semibold">{member.department}</span>
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      href={`/members/${member.username}`}
                      className="text-cyan-400 hover:underline text-[10px] font-semibold"
                    >
                      View Profile &rarr;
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
