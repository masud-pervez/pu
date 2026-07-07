import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import { Sparkles, Target, Eye, ShieldCheck, Heart, Users, HelpCircle, GraduationCap, Code, HeartPulse, ArrowRight } from "lucide-react";

export const revalidate = 0;

export default async function AboutPage() {
  // Fetch founder details
  const founder = await db.leader.findFirst({
    where: { slug: "masud-pervez" }
  });

  const coreValues = [
    { name: "Innovation", desc: "Pushing limits to explore new technological frontiers.", icon: <Code className="w-5 h-5 text-cyan-400" /> },
    { name: "People First", desc: "Prioritizing the health, growth, and autonomy of our members.", icon: <Users className="w-5 h-5 text-purple-400" /> },
    { name: "Excellence", desc: "Crafting products and providing care with absolute precision.", icon: <ShieldCheck className="w-5 h-5 text-emerald-400" /> },
    { name: "Collaboration", desc: "Unlocking synergy across our healthcare and software domains.", icon: <Heart className="w-5 h-5 text-pink-400" /> },
    { name: "Integrity", desc: "Maintaining transparent and compliant business operations.", icon: <Target className="w-5 h-5 text-indigo-400" /> },
    { name: "Future Thinking", desc: "Structuring operations to scale dynamically towards 2030.", icon: <Sparkles className="w-5 h-5 text-yellow-400" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white">
          Our Story, Values & Mission
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Discover how Purrfect Universe evolved from a single engineering department into a unified corporate ecosystem.
        </p>
      </div>

      {/* Story & Philosophy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="space-y-6">
          <h2 className="font-display font-bold text-2xl text-white">Our Journey</h2>
          <p className="text-sm text-slate-300 leading-relaxed font-sans">
            Founded in 2022, Purrfect Universe was established to bridge high-performance software engineering with specialized physical care diagnostics. We realized that corporate isolation slows innovation, whereas an interconnected ecosystem allows sister companies to collaborate and grow together.
          </p>
          <p className="text-sm text-slate-400 leading-relaxed font-sans">
            By implementing shared administrative tools, strict coding guidelines, and academic research collaborations, we have nurtured teams that deliver impact across multiple business sectors.
          </p>
          <div className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-start space-x-3">
            <GraduationCap className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-white">Cooperative Philosophy</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">
                We believe that when software developers, healthcare providers, and creatives collaborate in a single network, it unlocks innovations that isolated organizations can never conceive.
              </p>
            </div>
          </div>
        </div>
        <div className="relative h-80 rounded-2xl overflow-hidden border border-white/10 group">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"
            alt="Collaboration at Purrfect Universe"
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent opacity-60" />
        </div>
      </div>

      {/* Mission & Vision Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="glass-panel p-8 rounded-2xl border-l-2 border-cyan-500 shadow-md">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-6">
            <Target className="w-5 h-5 text-cyan-400" />
          </div>
          <h3 className="font-display font-bold text-xl text-white">Ecosystem Mission</h3>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed font-sans">
            To build market-leading sister companies, empower talented professionals with modern technical resources, and create high-performing services that positively affect physical health and business performance.
          </p>
        </div>
        <div className="glass-panel p-8 rounded-2xl border-l-2 border-purple-500 shadow-md">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-6">
            <Eye className="w-5 h-5 text-purple-400" />
          </div>
          <h3 className="font-display font-bold text-xl text-white">Ecosystem Vision</h3>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed font-sans">
            To establish a globally recognized corporate ecosystem where software engineers, doctors, research specialists, and creative professionals collaborate seamlessly, powered by data integrity and machine learning.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-2xl text-white">Core Corporate Values</h2>
          <p className="text-xs text-slate-500 mt-2 font-sans">The shared values guiding all decisions across our corporate universe.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((val) => (
            <div key={val.name} className="glass-panel p-6 rounded-2xl hover:border-white/10 transition-colors duration-200">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-4">
                {val.icon}
              </div>
              <h4 className="text-sm font-semibold text-white">{val.name}</h4>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed font-sans">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Founder's Message */}
      {founder && (
        <div className="glass-panel rounded-3xl p-8 md:p-12 border border-purple-500/10 shadow-[0_0_40px_rgba(124,58,237,0.05)] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-950/10 via-cyan-900/5 to-transparent blur-md pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center relative z-10">
            {/* Founder Photo */}
            <div className="flex flex-col items-center text-center">
              <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-purple-500/30 shadow-2xl">
                <img src={founder.photo} alt={founder.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mt-4">{founder.name}</h3>
              <p className="text-xs text-purple-400 font-sans mt-0.5">{founder.position}</p>
              <div className="flex space-x-3 mt-3">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-xs text-slate-500 hover:text-cyan-400">LinkedIn</a>
                <span className="text-slate-700">&bull;</span>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-xs text-slate-500 hover:text-cyan-400">Twitter</a>
              </div>
            </div>

            {/* Message Body */}
            <div className="lg:col-span-2 space-y-6">
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest block">
                MESSAGE FROM THE CHAIRMAN
              </span>
              <blockquote className="text-base text-slate-300 italic font-sans leading-relaxed">
                &ldquo;{founder.visionStatement}&rdquo;
              </blockquote>
              <div className="space-y-4 text-sm text-slate-400 leading-relaxed font-sans">
                <p>
                  At Purrfect Universe, we believe the traditional boundaries between business, technology, and health-sciences are fading. The future belongs to integrated networks where engineering speed supports medical rehabilitation, and professional directories bring talented teams together.
                </p>
                <p>
                  Our goal is to give each sister company the financial, technical, and architectural guidance needed to create world-class products. We are building an open ecosystem of growth, and we welcome partners, investors, and developers to join us.
                </p>
              </div>
              
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <Link
                  href="/leadership/masud-pervez"
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center group"
                >
                  View Founder Profile
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <span className="text-[10px] text-slate-500 font-sans">Chairman Office &bull; Purrfect Universe Group</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
