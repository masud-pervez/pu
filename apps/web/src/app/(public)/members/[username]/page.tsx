import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ArrowLeft, Mail, ShieldCheck, Cpu, Code, HeartHandshake, Link as LinkIcon, Compass, Sparkles } from "lucide-react";

export const revalidate = 0;

interface PageProps {
  params: Promise<{ username: string }>;
}

export default async function MemberProfile({ params }: PageProps) {
  const { username } = await params;

  // Fetch member profile
  const member = await db.member.findUnique({
    where: { username },
    include: { company: true }
  });

  if (!member) {
    notFound();
  }

  const skills = JSON.parse(member.skills) as string[];
  const socialLinks = JSON.parse(member.socialLinks) as Record<string, string>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/members"
          className="text-xs text-slate-400 hover:text-white inline-flex items-center group font-sans"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5 transform group-hover:-translate-x-0.5 transition-transform" />
          Back to Members Directory
        </Link>
      </div>

      {/* Profile Header */}
      <section className="glass-panel p-6 sm:p-8 rounded-3xl mb-8 relative overflow-hidden border border-purple-500/10 shadow-[0_0_50px_rgba(124,58,237,0.02)]">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/10 via-cyan-900/5 to-transparent blur-md pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-purple-500/20 shadow-2xl flex-shrink-0">
              <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest bg-purple-900/10 border border-purple-500/10 px-2.5 py-0.5 rounded-full inline-block">
                {member.department}
              </span>
              <h1 className="font-display font-bold text-2xl text-white mt-2">{member.name}</h1>
              <p className="text-sm text-slate-300 font-sans mt-0.5">{member.designation}</p>
              
              {/* Company Coordinate */}
              <div className="mt-2 text-xs text-slate-400 flex items-center justify-center sm:justify-start">
                <Compass className="w-3.5 h-3.5 text-cyan-400 mr-1.5" />
                <span>Assigned Company: </span>
                <Link href={`/companies/${member.company.slug}`} className="text-cyan-400 hover:underline ml-1">
                  {member.company.name}
                </Link>
              </div>
            </div>
          </div>

          {/* Social Icons & Email */}
          <div className="flex flex-col items-center sm:items-end gap-3 border-t sm:border-t-0 border-white/5 pt-4 sm:pt-0 w-full sm:w-auto">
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
            <div className="flex items-center space-x-1.5 bg-cyan-950/15 border border-cyan-500/10 px-3 py-1.5 rounded-xl">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs text-slate-300">{member.contactEmail}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Profile Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Columns: Bio & Journey */}
        <div className="md:col-span-2 space-y-8">
          {/* Professional Bio */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <h2 className="font-display font-bold text-lg text-white mb-4">Professional Biography</h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {member.bio}
            </p>
          </div>

          {/* Journey */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden border-l border-purple-500/30">
            <div className="absolute top-4 right-4 text-purple-500/15">
              <Sparkles className="w-16 h-16" />
            </div>
            <h2 className="font-display font-bold text-lg text-white mb-4">Journey in Purrfect Universe</h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {member.journey}
            </p>
          </div>
        </div>

        {/* Right Column: Skills */}
        <div className="space-y-8">
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-display font-bold text-base text-white mb-4">Skills & Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs text-slate-300 bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl font-sans"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Verification Box */}
          <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-6 text-center">
            <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Verified Profile</h4>
            <p className="text-[10px] text-slate-500 font-sans mt-1">
              Member credentials and certifications verified by Purrfect Universe Group HR.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
