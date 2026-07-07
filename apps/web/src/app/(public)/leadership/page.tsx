import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import { ChevronRight, Shield, Award, Sparkles, Building } from "lucide-react";

export const revalidate = 0;

export default async function LeadershipDirectory() {
  const leaders = await db.leader.findMany({
    include: { company: true },
    orderBy: { hierarchyLevel: "asc" }
  });

  // Group leaders by hierarchy levels
  const founderAndBoard = leaders.filter(l => l.hierarchyLevel <= 2);
  const companyLeaders = leaders.filter(l => l.hierarchyLevel > 2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">
          Ecosystem Command
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          Group Leadership
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Meet the tech visionaries, board advisors, and corporate directors driving operational excellence across the Purrfect Universe companies.
        </p>
      </div>

      {/* Level 1: Founder & Group Board */}
      <section className="mb-16">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-2xl text-white inline-flex items-center">
            <Shield className="w-5 h-5 text-purple-400 mr-2" />
            Group Board & Governance
          </h2>
          <div className="h-0.5 w-12 bg-purple-500 mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {founderAndBoard.map((leader) => {
            const achievements = JSON.parse(leader.achievements) as string[];
            return (
              <div
                key={leader.id}
                className="glass-panel p-6 sm:p-8 rounded-2xl flex flex-col justify-between group hover:border-purple-500/20 transition-all duration-300 shadow-xl border border-purple-500/5"
              >
                <div>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 rounded-full overflow-hidden border border-white/10 flex-shrink-0">
                      <img src={leader.photo} alt={leader.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-white group-hover:text-cyan-300 transition-colors">
                        {leader.name}
                      </h3>
                      <p className="text-xs text-purple-400 font-sans">{leader.position}</p>
                      <span className="text-[9px] text-cyan-400 font-sans mt-1 bg-cyan-900/10 border border-cyan-500/10 px-2 py-0.5 rounded-full inline-block uppercase tracking-wider font-semibold">
                        Group Level
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-3">
                    {leader.biography}
                  </p>

                  <div className="mt-4">
                    <h5 className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest font-sans">Key Milestones</h5>
                    <ul className="mt-2 space-y-1">
                      {achievements.slice(0, 2).map((ach) => (
                        <li key={ach} className="text-[11px] text-slate-400 flex items-start font-sans">
                          <Award className="w-3.5 h-3.5 text-yellow-500 mr-1.5 flex-shrink-0 mt-0.5" />
                          {ach}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <Link
                    href={`/leadership/${leader.slug}`}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center group/btn"
                  >
                    Read Biography Details
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Level 2: Company Leadership */}
      {companyLeaders.length > 0 && (
        <section>
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl text-white inline-flex items-center">
              <Building className="w-5 h-5 text-cyan-400 mr-2" />
              Company Directors & CEOs
            </h2>
            <div className="h-0.5 w-12 bg-cyan-500 mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyLeaders.map((leader) => {
              const achievements = JSON.parse(leader.achievements) as string[];
              return (
                <div
                  key={leader.id}
                  className="glass-panel p-6 rounded-2xl flex flex-col justify-between group hover:border-cyan-500/20 transition-all duration-300 shadow-md"
                >
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden border border-white/10 flex-shrink-0">
                        <img src={leader.photo} alt={leader.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                          {leader.name}
                        </h3>
                        <p className="text-xs text-purple-400 font-sans line-clamp-1">{leader.position}</p>
                        {leader.company && (
                          <span className="text-[9px] text-slate-400 font-sans bg-white/5 px-2 py-0.5 rounded-full inline-block mt-0.5">
                            {leader.company.name}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-3">
                      {leader.biography}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                    <Link
                      href={`/leadership/${leader.slug}`}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center group/btn"
                    >
                      Read Biography
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
