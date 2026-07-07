import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import { ChevronRight, ArrowUpRight, Cpu, Activity, Award } from "lucide-react";

export const revalidate = 0;

export default async function CompaniesDirectory() {
  const companies = await db.company.findMany({
    orderBy: { foundedYear: "asc" }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">
          Corporate Ecosystem
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          Our Sister Companies
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Purrfect Universe operates specialized businesses across the software development, physical diagnostics, and healthcare automation industries.
        </p>
      </div>

      {/* Directory Cards */}
      <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
        {companies.map((company) => {
          const services = JSON.parse(company.services) as string[];
          const statistics = JSON.parse(company.statistics) as Record<string, string>;
          const isPSL = company.slug === "purrfect-software";

          return (
            <div
              key={company.id}
              className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row justify-between gap-8 group hover:border-purple-500/20 transition-all duration-300 shadow-lg"
            >
              {/* Left Column: Details */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-900 border border-white/10 flex-shrink-0">
                    <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-2xl text-white group-hover:text-cyan-300 transition-colors">
                      {company.name}
                    </h2>
                    <p className="text-xs text-purple-400 font-sans mt-0.5">{company.industry} &bull; Founded {company.foundedYear}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {company.description}
                </p>

                {/* Services Tags */}
                <div>
                  <h4 className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Focus Areas & Services</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {services.map((service) => (
                      <span
                        key={service}
                        className="text-[10px] text-slate-300 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Statistics Grid & CTAs */}
              <div className="w-full md:w-64 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/5 pt-6 md:pt-0 md:pl-8">
                {/* Stats */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Performance Metrics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(statistics).map(([key, value]) => (
                      <div key={key} className="bg-white/5 p-3 rounded-xl text-center border border-white/5">
                        <div className="text-[10px] text-slate-500 font-sans">{key}</div>
                        <div className="text-sm font-bold text-white mt-0.5">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="space-y-3 mt-8">
                  <Link
                    href={`/companies/${company.slug}`}
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-white shadow-lg transition-colors cursor-pointer"
                  >
                    Explore Company Profile
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                  <a
                    href={company.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 hover:text-white border border-white/10 transition-colors"
                  >
                    Visit Corporate Website
                    <ArrowUpRight className="w-3 h-3 ml-1 text-slate-500" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
