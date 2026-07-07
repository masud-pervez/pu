import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import JobApplicationForm from "./JobApplicationForm";
import { ArrowLeft, MapPin, Briefcase, Clock, Compass, ShieldCheck } from "lucide-react";

export const revalidate = 0;

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function JobDetail({ params }: PageProps) {
  const { id } = await params;

  // Fetch the job post
  const job = await db.jobPost.findUnique({
    where: { id },
    include: { company: true }
  });

  if (!job) {
    notFound();
  }

  const responsibilities = JSON.parse(job.responsibilities) as string[];
  const requirements = JSON.parse(job.requirements) as string[];
  const benefits = JSON.parse(job.benefits) as string[];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/careers"
          className="text-xs text-slate-400 hover:text-white inline-flex items-center group font-sans"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5 transform group-hover:-translate-x-0.5 transition-transform" />
          Back to Open Opportunities
        </Link>
      </div>

      {/* Header Info */}
      <section className="glass-panel p-6 sm:p-8 rounded-3xl mb-12 relative overflow-hidden border border-purple-500/10">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/10 via-cyan-900/5 to-transparent blur-md pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-[9px] font-bold text-purple-400 uppercase tracking-widest bg-purple-900/10 border border-purple-500/10 px-2.5 py-0.5 rounded">
              {job.company.name}
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mt-3">{job.position}</h1>
            
            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-400 font-sans">
              <span className="flex items-center">
                <Briefcase className="w-4 h-4 mr-1.5 text-purple-400" />
                {job.department}
              </span>
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1.5 text-cyan-400" />
                {job.location}
              </span>
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1.5 text-pink-400" />
                {job.employmentType} &bull; {job.experience}
              </span>
            </div>
          </div>

          <div className="text-xs text-slate-400 flex items-center">
            <Compass className="w-4 h-4 text-cyan-400 mr-1.5" />
            <span>Under Concern: </span>
            <Link href={`/companies/${job.company.slug}`} className="text-cyan-400 hover:underline ml-1 font-semibold">
              {job.company.name}
            </Link>
          </div>
        </div>
      </section>

      {/* Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Job Description details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Responsibilities */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <h2 className="font-display font-bold text-lg text-white mb-4">Core Responsibilities</h2>
            <ul className="space-y-3">
              {responsibilities.map((resp, index) => (
                <li key={index} className="text-xs sm:text-sm text-slate-300 flex items-start font-sans">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3 mt-2 flex-shrink-0" />
                  {resp}
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <h2 className="font-display font-bold text-lg text-white mb-4">Role Requirements</h2>
            <ul className="space-y-3">
              {requirements.map((req, index) => (
                <li key={index} className="text-xs sm:text-sm text-slate-300 flex items-start font-sans">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-3 mt-2 flex-shrink-0" />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl">
            <h2 className="font-display font-bold text-lg text-white mb-4">Compensation & Benefits</h2>
            <ul className="space-y-3">
              {benefits.map((ben, index) => (
                <li key={index} className="text-xs sm:text-sm text-slate-300 flex items-start font-sans">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-450 mr-3 mt-2 flex-shrink-0" />
                  {ben}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Application Form */}
        <div>
          <div className="sticky top-24 space-y-6">
            <JobApplicationForm jobId={job.id} />
            
            <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-6 text-center">
              <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-sans">Safe Recruitment</h4>
              <p className="text-[10px] text-slate-500 font-sans mt-1 leading-relaxed">
                Your credentials are kept strictly private. Resumes are delivered securely to the respective company hiring manager.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
