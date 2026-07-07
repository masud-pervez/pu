import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ArrowLeft, Award, Shield, Sparkles, Compass, ShieldCheck } from "lucide-react";

export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function LeaderProfile({ params }: PageProps) {
  const { slug } = await params;

  // Fetch the leader profile
  const leader = await db.leader.findUnique({
    where: { slug },
    include: { company: true }
  });

  if (!leader) {
    notFound();
  }

  const achievements = JSON.parse(leader.achievements) as string[];
  const socialLinks = JSON.parse(leader.socialLinks) as Record<string, string>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/leadership"
          className="text-xs text-slate-400 hover:text-white inline-flex items-center group font-sans"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5 transform group-hover:-translate-x-0.5 transition-transform" />
          Back to Leadership Directory
        </Link>
      </div>

      {/* Leader Header Box */}
      <section className="glass-panel p-6 sm:p-8 rounded-3xl mb-8 relative overflow-hidden border border-purple-500/10 shadow-[0_0_50px_rgba(124,58,237,0.02)]">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/10 via-cyan-900/5 to-transparent blur-md pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
            <div className="w-24 h-24 rounded-full overflow-hidden border border-white/10 shadow-2xl flex-shrink-0">
              <img src={leader.photo} alt={leader.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest bg-purple-900/10 border border-purple-500/10 px-2.5 py-0.5 rounded-full inline-block">
                Level {leader.hierarchyLevel} Executive
              </span>
              <h1 className="font-display font-bold text-2xl text-white mt-2">{leader.name}</h1>
              <p className="text-sm text-slate-300 font-sans mt-0.5">{leader.position}</p>
              
              {leader.company && (
                <div className="mt-2 text-xs text-slate-400 flex items-center justify-center sm:justify-start">
                  <Compass className="w-3.5 h-3.5 text-cyan-400 mr-1.5" />
                  <span>Assigned Company: </span>
                  <Link href={`/companies/${leader.company.slug}`} className="text-cyan-400 hover:underline ml-1">
                    {leader.company.name}
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Socials & Info */}
          <div className="flex flex-col items-center sm:items-end gap-3 w-full sm:w-auto">
            <div className="flex space-x-2">
              {Object.entries(socialLinks).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white px-3 py-1.5 rounded-xl border border-white/5 text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Biography, Responsibilities, Contributions */}
        <div className="md:col-span-2 space-y-8">
          {/* Biography */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <h2 className="font-display font-bold text-lg text-white mb-4">Professional Biography</h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {leader.biography}
            </p>
          </div>

          {/* Vision statement */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border-l border-purple-500/30 relative overflow-hidden">
            <div className="absolute top-4 right-4 text-purple-500/10">
              <Sparkles className="w-12 h-12" />
            </div>
            <h2 className="font-display font-bold text-lg text-white mb-3">Leadership Vision</h2>
            <blockquote className="text-sm text-slate-300 italic font-sans leading-relaxed">
              &ldquo;{leader.visionStatement}&rdquo;
            </blockquote>
          </div>

          {/* Responsibilities & Contributions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-sm font-semibold text-white mb-3">Core Responsibilities</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{leader.responsibilities}</p>
            </div>
            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-sm font-semibold text-white mb-3">Ecosystem Contribution</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{leader.contribution}</p>
            </div>
          </div>
        </div>

        {/* Right Column: Achievements & Verification */}
        <div className="space-y-8">
          {/* Achievements */}
          {achievements.length > 0 && (
            <div className="glass-panel p-6 rounded-2xl">
              <h3 className="font-display font-bold text-base text-white mb-4">Key Achievements</h3>
              <ul className="space-y-3">
                {achievements.map((ach) => (
                  <li key={ach} className="text-xs text-slate-300 flex items-start font-sans">
                    <Award className="w-4.5 h-4.5 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" />
                    {ach}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Corporate Verification */}
          <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-6 text-center">
            <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-sans">Verified Executive</h4>
            <p className="text-[10px] text-slate-500 font-sans mt-1 leading-relaxed">
              Designation and organizational registry verified by Purrfect Universe Governance Board.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
