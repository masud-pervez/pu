"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Cpu, Activity, ArrowRight, ShieldCheck } from "lucide-react";

interface NodeData {
  id: string;
  name: string;
  slug: string;
  industry: string;
  color: string;
  icon: React.ReactNode;
  desc: string;
  stats: Record<string, string>;
  orbitRadius: number;
  speed: number;
}

export default function UniverseOrbit() {
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const companies: NodeData[] = [
    {
      id: "psl",
      name: "Purrfect Software Limited",
      slug: "purrfect-software",
      industry: "Software & AI Solutions",
      color: "from-cyan-400 to-blue-500",
      icon: <Cpu className="w-5 h-5 text-cyan-400" />,
      desc: "Enterprise Cloud Architectures, Custom SaaS applications, and high-performance automation scripts.",
      stats: { "Engineers": "30+", "Products": "4", "Uptime": "99.9%" },
      orbitRadius: 130,
      speed: 12
    },
    {
      id: "mm",
      name: "Motion Mechanics",
      slug: "motion-mechanics",
      industry: "Physiotherapy & Health-tech",
      color: "from-purple-500 to-pink-500",
      icon: <Activity className="w-5 h-5 text-purple-400" />,
      desc: "Evidence-led patient musculoskeletal clinics and upcoming intelligent rehabilitation platforms.",
      stats: { "Clinics": "3 Hubs", "Patients": "5,000+", "Specialists": "12" },
      orbitRadius: 210,
      speed: 8
    }
  ];

  return (
    <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-10 py-10">
      {/* 3D-feel Orbit Map Area */}
      <div className="relative w-full max-w-[500px] h-[500px] flex items-center justify-center bg-radial-gradient from-purple-950/10 to-transparent rounded-full border border-white/5 shadow-2xl overflow-hidden">
        {/* Particle/Grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
        
        {/* Core Node: Purrfect Universe */}
        <motion.div
          className="relative z-20 w-24 h-24 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-900 border-2 border-white/20 flex flex-col items-center justify-center text-center cursor-pointer shadow-[0_0_50px_rgba(124,58,237,0.4)]"
          whileHover={{ scale: 1.05 }}
          onClick={() => setSelectedNode(null)}
        >
          <div className="absolute inset-0 rounded-full bg-violet-600/30 blur-md animate-pulse-slow" />
          <Sparkles className="w-7 h-7 text-cyan-300 animate-pulse" />
          <span className="font-display font-bold text-[10px] text-white tracking-widest uppercase mt-1">
            CORE
          </span>
        </motion.div>

        {/* Orbit Rings & Orbiting Nodes */}
        {companies.map((company, index) => {
          const orbitTime = company.speed;
          return (
            <div key={company.id} className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {/* Ring path */}
              <div
                style={{
                  width: `${company.orbitRadius * 2}px`,
                  height: `${company.orbitRadius * 2}px`,
                }}
                className="rounded-full border border-dashed border-white/10 absolute z-10"
              />

              {/* Orbit rotation container */}
              <motion.div
                style={{
                  width: `${company.orbitRadius * 2}px`,
                  height: `${company.orbitRadius * 2}px`,
                }}
                className="absolute z-15 flex items-center justify-start pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: orbitTime,
                  ease: "linear",
                }}
              >
                {/* Orbital Node Dot */}
                <motion.div
                  style={{
                    x: -20,
                  }}
                  className={`pointer-events-auto w-10 h-10 rounded-xl bg-slate-900 border border-white/15 flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.8)]`}
                  whileHover={{ scale: 1.2, borderColor: "rgba(6, 182, 212, 0.6)" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedNode(company);
                  }}
                  onMouseEnter={() => setHoveredNode(company.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  {/* Internal Icon */}
                  {company.icon}
                  
                  {/* Interactive Name tag on hover */}
                  {hoveredNode === company.id && (
                    <div className="absolute left-12 whitespace-nowrap bg-slate-950/90 text-white text-[11px] font-medium py-1 px-2.5 rounded-md border border-white/10 shadow-lg font-sans">
                      {company.name}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </div>
          );
        })}

        {/* Helper Instructions overlay */}
        <div className="absolute bottom-4 left-4 right-4 text-center pointer-events-none">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">
            Click orbit nodes to inspect sister concern details
          </p>
        </div>
      </div>

      {/* Selected Company details side card */}
      <div className="w-full lg:w-[450px] min-h-[320px] flex flex-col justify-between p-6 rounded-2xl glass-panel relative overflow-hidden">
        {selectedNode ? (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col h-full justify-between"
          >
            {/* Header info */}
            <div>
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-xl bg-gradient-to-tr ${selectedNode.color} bg-opacity-20`}>
                  {selectedNode.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white">{selectedNode.name}</h3>
                  <span className="text-xs text-cyan-400 font-medium font-sans">{selectedNode.industry}</span>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed font-sans">
                {selectedNode.desc}
              </p>
            </div>

            {/* Statistics Row */}
            <div className="grid grid-cols-3 gap-2 mt-6 p-3 bg-white/5 rounded-xl border border-white/5">
              {Object.entries(selectedNode.stats).map(([key, val]) => (
                <div key={key} className="text-center">
                  <div className="text-xs text-slate-500 font-sans">{key}</div>
                  <div className="text-sm font-bold text-white mt-0.5">{val}</div>
                </div>
              ))}
            </div>

            {/* Navigation links */}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
              <Link
                href={`/companies/${selectedNode.slug}`}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center group/btn"
              >
                Explore Company Portal
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 transform group-hover/btn:translate-x-1 transition-transform" />
              </Link>
              <span className="text-[10px] text-slate-500 font-sans flex items-center">
                <ShieldCheck className="w-3 h-3 text-purple-400 mr-1" />
                Active Satellite
              </span>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-10 h-full">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="font-display font-bold text-base text-white">Purrfect Universe Ecosystem</h3>
            <p className="text-xs text-slate-400 mt-2 max-w-xs font-sans">
              Our business universe houses multiple pioneer concerns working in technology, software automation, and clinical rehabilitation. 
            </p>
            <p className="text-xs text-slate-500 mt-2 max-w-xs font-sans">
              Hover and select one of the orbiting nodes to read their summary profiles, stats, and portal coordinates.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
