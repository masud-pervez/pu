import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ArrowLeft, Target, Cpu, ShieldCheck, Compass, Sparkles } from "lucide-react";

export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetail({ params }: PageProps) {
  const { slug } = await params;

  // Fetch the project
  const project = await db.project.findUnique({
    where: { slug },
    include: { company: true }
  });

  if (!project) {
    notFound();
  }

  const tech = JSON.parse(project.technology) as string[];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/projects"
          className="text-xs text-slate-400 hover:text-white inline-flex items-center group font-sans"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5 transform group-hover:-translate-x-0.5 transition-transform" />
          Back to Projects & Ventures
        </Link>
      </div>

      {/* Project Header Box */}
      <section className="glass-panel p-6 sm:p-8 rounded-3xl mb-8 relative overflow-hidden border border-purple-500/10 shadow-[0_0_50px_rgba(124,58,237,0.02)]">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/10 via-cyan-900/5 to-transparent blur-md pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div>
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest bg-purple-900/10 border border-purple-500/10 px-2.5 py-0.5 rounded-full inline-block">
              {project.category}
            </span>
            <h1 className="font-display font-bold text-2xl text-white mt-2">{project.name}</h1>
            
            {/* Company Coordinate */}
            <div className="mt-2 text-xs text-slate-400 flex items-center">
              <Compass className="w-3.5 h-3.5 text-cyan-400 mr-1.5" />
              <span>Developed by: </span>
              <Link href={`/companies/${project.company.slug}`} className="text-cyan-400 hover:underline ml-1 font-semibold">
                {project.company.name}
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-1.5">
            <span className={`text-[10px] font-bold px-3 py-1 rounded-full ${
              project.status === 'Live' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' :
              project.status === 'In Development' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/10' :
              'bg-slate-500/10 text-slate-400 border border-slate-500/10'
            }`}>
              {project.status}
            </span>
            <span className="text-[10px] text-slate-500 font-sans">Timeline: {project.timeline}</span>
          </div>
        </div>
      </section>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Columns: Overview, Problem & Solution */}
        <div className="md:col-span-2 space-y-8">
          {/* Overview */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <h2 className="font-display font-bold text-lg text-white mb-4">Project Overview</h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {project.description}
            </p>
          </div>

          {/* Problem Statement */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border-l border-red-500/30">
            <h2 className="font-display font-bold text-lg text-white mb-4">The Challenge</h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {project.problem}
            </p>
          </div>

          {/* Solution Statement */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border-l border-emerald-500/30">
            <h2 className="font-display font-bold text-lg text-white mb-4">The Solution</h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Right Column: Tech stack & outcomes */}
        <div className="space-y-8">
          {/* Technology chips */}
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-display font-bold text-base text-white mb-4">Technology Stack</h3>
            <div className="flex flex-wrap gap-2">
              {tech.map((t) => (
                <span
                  key={t}
                  className="text-xs text-slate-300 bg-white/5 border border-white/5 px-3 py-1.5 rounded-xl font-sans"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Outcomes / Results */}
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-purple-500/10">
            <div className="absolute top-4 right-4 text-purple-500/10">
              <Sparkles className="w-12 h-12" />
            </div>
            <h3 className="font-display font-bold text-base text-white mb-4">Results & Impact</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {project.results}
            </p>
          </div>

          {/* Verification Box */}
          <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-6 text-center">
            <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-sans">Verified Delivery</h4>
            <p className="text-[10px] text-slate-500 font-sans mt-1 leading-relaxed">
              Product builds and medical guidelines verified under company code assurance guidelines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
