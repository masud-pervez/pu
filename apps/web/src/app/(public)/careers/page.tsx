import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import { Briefcase, MapPin, Clock, ArrowRight, ShieldCheck } from "lucide-react";

export const revalidate = 0;

export default async function CareersPage() {
  const jobs = await db.jobPost.findMany({
    where: { status: "Active" },
    include: { company: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">
          Ecosystem Recruitment
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          Open Careers Listings
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Join our sister companies in software development, clinical rehabilitation, and health-tech integrations.
        </p>
      </div>

      {/* Culture callouts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
        <div className="glass-panel p-6 rounded-2xl">
          <h4 className="text-sm font-semibold text-white">Why Join Us?</h4>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed font-sans">
            We provide structured learning paths, mentorship programs, and coordinate cross-industry collaborations between software engineers and health specialists.
          </p>
        </div>
        <div className="glass-panel p-6 rounded-2xl">
          <h4 className="text-sm font-semibold text-white">Culture & Values</h4>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed font-sans">
            Autonomy, clean engineering practices, evidence-based physical diagnostics, and a cooperative environment where people always come first.
          </p>
        </div>
        <div className="glass-panel p-6 rounded-2xl">
          <h4 className="text-sm font-semibold text-white">Growth & Benefits</h4>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed font-sans">
            Competitive salary compensation, performance bonuses, study sponsorships, medical subsidies, and a clear path to leadership.
          </p>
        </div>
      </div>

      {/* Jobs list */}
      <div className="max-w-3xl mx-auto space-y-6">
        <h2 className="font-display font-bold text-xl text-white mb-6">Current Vacancies</h2>
        
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div
              key={job.id}
              className="glass-panel p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-purple-500/20 transition-all duration-200"
            >
              <div>
                <span className="text-[9px] font-bold text-purple-400 uppercase tracking-widest bg-purple-900/10 border border-purple-500/10 px-2 py-0.5 rounded">
                  {job.company.name}
                </span>
                <h3 className="font-display font-bold text-lg text-white mt-2 group-hover:text-cyan-300 transition-colors">
                  {job.position}
                </h3>
                
                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-500 font-sans">
                  <span className="flex items-center">
                    <Briefcase className="w-3.5 h-3.5 mr-1 text-purple-400" />
                    {job.department}
                  </span>
                  <span className="flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                    {job.location}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1 text-pink-400" />
                    {job.employmentType} &bull; {job.experience}
                  </span>
                </div>
              </div>

              <div className="flex-shrink-0 pt-4 sm:pt-0">
                <Link
                  href={`/careers/${job.id}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 hover:text-white border border-white/5 group/btn transition-colors cursor-pointer"
                >
                  View Details & Apply
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 glass-panel rounded-2xl">
            <p className="text-sm text-slate-500 font-sans">No careers opportunities are currently active. Please check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
}
