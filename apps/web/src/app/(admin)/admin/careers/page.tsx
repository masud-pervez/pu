import React from "react";
import { getAdminSession } from "@/lib/session";
import { db } from "@/lib/db";
import { Briefcase, AlertOctagon, FileText, Download, Mail, Phone, Calendar } from "lucide-react";
import NewJobForm from "./NewJobForm";

export const revalidate = 0;

export default async function AdminCareersPage() {
  const session = await getAdminSession();
  if (!session) return null;

  // Check RBAC permissions: Super Admin and HR Manager have full write access
  const hasWriteAccess = ["Super Admin", "HR Manager"].includes(session.role);

  // Fetch job listings
  const jobs = await db.jobPost.findMany({
    include: { company: true },
    orderBy: { createdAt: "desc" }
  });

  // Fetch candidate applications
  const applications = await db.jobApplication.findMany({
    include: { jobPost: { include: { company: true } } },
    orderBy: { createdAt: "desc" }
  });

  // Fetch companies for job post dropdown
  const companies = await db.company.findMany({
    orderBy: { name: "asc" }
  });

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Careers & Applications</h1>
        <p className="text-xs text-slate-400 font-sans mt-1">
          Post new job openings, manage active listings, and inspect submitted candidate resumes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Columns: Open Job Positions & Add New Job Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Post New Job Form (only visible if write access is granted) */}
          {hasWriteAccess ? (
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-purple-500/10 shadow-[0_0_40px_rgba(124,58,237,0.02)]">
              <h3 className="font-display font-bold text-lg text-white mb-6">Post a New Vacancy</h3>
              <NewJobForm companies={companies} />
            </div>
          ) : (
            <div className="glass-panel p-6 rounded-xl border border-white/5 bg-slate-950/20 text-center font-sans text-xs text-slate-450">
              <AlertOctagon className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
              Only Super Admins and HR Managers can post new job vacancies.
            </div>
          )}

          {/* Active Jobs list */}
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-display font-bold text-lg text-white mb-6">Active Vacancies ({jobs.length})</h3>
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.id} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center justify-between font-sans">
                  <div>
                    <h4 className="text-sm font-semibold text-white">{job.position}</h4>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {job.company.name} &bull; {job.department} &bull; {job.location}
                    </p>
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/10">
                    {job.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Candidate Applications */}
        <div className="space-y-8">
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
            <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center">
              <FileText className="w-5 h-5 text-purple-400 mr-2" />
              Candidate Submissions ({applications.length})
            </h3>

            <div className="space-y-6">
              {applications.length > 0 ? (
                applications.map((app) => (
                  <div key={app.id} className="bg-slate-900/60 border border-white/5 p-4 rounded-xl space-y-4 font-sans text-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold text-white text-sm">{app.fullName}</div>
                        <div className="text-[10px] text-purple-400 mt-0.5">Applied: {app.jobPost.position}</div>
                        <div className="text-[9px] text-slate-500 mt-0.5">Company: {app.jobPost.company.name}</div>
                      </div>
                      <span className="text-[9px] font-bold bg-cyan-900/10 text-cyan-400 px-2 py-0.5 rounded-full">
                        {app.status}
                      </span>
                    </div>

                    {/* Cover letter snippet */}
                    <div className="p-2.5 bg-white/5 rounded border border-white/5 text-slate-400 max-h-20 overflow-y-auto leading-relaxed text-[11px]">
                      {app.coverLetter}
                    </div>

                    {/* Contacts & Resume URL */}
                    <div className="pt-2 border-t border-white/5 flex flex-col gap-1.5 text-slate-500 text-[10px]">
                      <div className="flex items-center">
                        <Mail className="w-3.5 h-3.5 mr-1.5 text-slate-550" />
                        {app.email}
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-3.5 h-3.5 mr-1.5 text-slate-550" />
                        {app.phone}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1.5 text-slate-550" />
                        {new Date(app.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <a
                      href={app.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 mr-1.5" />
                      Inspect Candidate Resume File
                    </a>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-slate-550 text-xs font-sans">
                  No submissions have been received yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
