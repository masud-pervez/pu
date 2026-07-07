import React from "react";
import { db } from "@/lib/db";
import { Sparkles, Calendar, TrendingUp, CheckCircle, Circle, Globe } from "lucide-react";

export const revalidate = 0;

export default async function Vision2030Page() {
  const phases = await db.roadmapPhase.findMany({
    orderBy: { phase: "asc" }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">
          Corporate Roadmap
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          Vision 2030 & Future Plans
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Tracing our path from regional software operations in 2022 to a globally integrated tech-health ecosystem in 2030.
        </p>
      </div>

      {/* Timeline container */}
      <div className="relative max-w-4xl mx-auto">
        {/* Central timeline axis line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-400 to-slate-800 transform md:-translate-x-1/2 pointer-events-none" />

        {/* Timeline Nodes */}
        <div className="space-y-16">
          {phases.map((phase, index) => {
            const isLeft = index % 2 === 0;
            const isCompleted = phase.status === "Completed";
            const isInProgress = phase.status === "In Progress";

            return (
              <div key={phase.id} className="relative flex flex-col md:flex-row items-start md:items-center">
                {/* Visual node on axis */}
                <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-slate-900 border-2 transform -translate-x-[11px] flex items-center justify-center z-10"
                     style={{ borderColor: isCompleted ? '#10b981' : isInProgress ? '#a855f7' : '#4b5563' }}>
                  {isCompleted ? (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  ) : isInProgress ? (
                    <div className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
                  ) : (
                    <Circle className="w-3 h-3 text-slate-600" />
                  )}
                </div>

                {/* Card placement */}
                <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isLeft ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"}`}>
                  <div className="glass-panel p-6 sm:p-8 rounded-2xl hover:border-white/10 transition-colors shadow-lg relative overflow-hidden">
                    {/* Floating Glow on active phase */}
                    {isInProgress && (
                      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-purple-500/5 blur-xl pointer-events-none" />
                    )}

                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">
                      Phase 0{phase.phase}
                    </span>
                    <span className="text-xs text-purple-400 font-semibold font-sans mt-1 block">
                      {phase.year}
                    </span>

                    <h3 className="font-display font-bold text-lg text-white mt-3 group-hover:text-cyan-300 transition-colors">
                      {phase.title}
                    </h3>
                    
                    <p className="mt-3 text-xs sm:text-sm text-slate-350 leading-relaxed font-sans">
                      {phase.description}
                    </p>

                    <div className={`mt-6 inline-flex items-center text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      isCompleted ? 'bg-emerald-500/10 text-emerald-400' :
                      isInProgress ? 'bg-purple-500/10 text-purple-400' :
                      'bg-slate-500/10 text-slate-400'
                    }`}>
                      {phase.status}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Global vision board */}
      <section className="mt-24 max-w-4xl mx-auto glass-panel p-8 rounded-3xl text-center relative overflow-hidden border border-cyan-500/10">
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/10 via-transparent to-transparent blur-md pointer-events-none" />
        <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center mx-auto mb-4">
          <Globe className="w-6 h-6 text-cyan-400 animate-pulse" />
        </div>
        <h2 className="font-display font-bold text-xl text-white">2030 Global Reach Vision</h2>
        <p className="mt-3 text-sm text-slate-400 max-w-xl mx-auto leading-relaxed font-sans">
          By 2030, Purrfect Universe aims to operate cross-border software consulting firms and clinical health diagnostic chains across international tech hubs, powered by our custom software tools and telemetry interfaces.
        </p>
      </section>
    </div>
  );
}
