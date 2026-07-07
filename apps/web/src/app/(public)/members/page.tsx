import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import { Search, ChevronRight, UserCheck, Shield } from "lucide-react";

export const revalidate = 0;

interface PageProps {
  searchParams: Promise<{ dept?: string }>;
}

export default async function MembersDirectory({ searchParams }: PageProps) {
  const { dept } = await searchParams;
  const activeDept = dept || "All";

  // Fetch all departments for filter tabs
  const departments = ["All", "Engineering", "Healthcare", "Management", "Creative"];

  // Fetch members filterable by department
  const members = await db.member.findMany({
    where: activeDept === "All" ? undefined : { department: activeDept },
    include: { company: true },
    orderBy: { name: "asc" }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">
          Ecosystem Directory
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          Universe Members
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Browse the professional profiles of engineers, physical therapists, creative designers, and group managers in the Purrfect Universe network.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-10 max-w-2xl mx-auto">
        {departments.map((d) => (
          <Link
            key={d}
            href={d === "All" ? "/members" : `/members?dept=${d}`}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all duration-150 cursor-pointer ${
              activeDept === d
                ? "bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-600/10"
                : "glass-panel border-white/5 text-slate-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {d} Members
          </Link>
        ))}
      </div>

      {/* Grid of Member Cards */}
      {members.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member) => {
            const skills = JSON.parse(member.skills) as string[];
            return (
              <div
                key={member.id}
                className="glass-panel p-6 rounded-2xl flex flex-col justify-between items-center text-center group hover:border-purple-500/20 transition-all duration-300"
              >
                {/* Photo & Identity */}
                <div className="flex flex-col items-center">
                  <div className="relative w-24 h-24 rounded-full overflow-hidden border border-white/10 group-hover:scale-102 transition-transform duration-300">
                    <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <h3 className="font-display font-bold text-base text-white mt-4 line-clamp-1 group-hover:text-cyan-300 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-sans mt-0.5 leading-tight">{member.designation}</p>
                  
                  <div className="flex items-center justify-center space-x-1.5 mt-2">
                    <span className="text-[10px] text-slate-500 font-sans">{member.company.name}</span>
                  </div>
                  <span className="text-[9px] text-purple-400 font-sans mt-1 bg-purple-900/10 border border-purple-500/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                    {member.department}
                  </span>

                  <p className="text-xs text-slate-400 font-sans mt-4 line-clamp-2 leading-relaxed italic">
                    &ldquo;{member.bio}&rdquo;
                  </p>
                </div>

                {/* Skills Preview */}
                <div className="w-full mt-6">
                  <div className="flex flex-wrap justify-center gap-1">
                    {skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="text-[9px] text-slate-300 bg-white/5 border border-white/5 px-2 py-0.5 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                    {skills.length > 3 && (
                      <span className="text-[9px] text-slate-500 px-1">+ {skills.length - 3} more</span>
                    )}
                  </div>
                  
                  {/* View Details Link */}
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <Link
                      href={`/members/${member.username}`}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center group/btn cursor-pointer"
                    >
                      View Professional Profile
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 glass-panel rounded-2xl">
          <p className="text-sm text-slate-500">No members found in the {activeDept} department.</p>
        </div>
      )}
    </div>
  );
}
