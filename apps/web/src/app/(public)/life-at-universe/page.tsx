import React from "react";
import { Sparkles, Calendar, Coffee, Award, Users, BookOpen } from "lucide-react";

export default function LifeAtUniverse() {
  const galleries = [
    { title: "Weekly Tech Syncs", desc: "Our engineering cohorts assemble to present new software patterns, review pull request criteria, and exchange knowledge.", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&auto=format&fit=crop&q=80", icon: <BookOpen className="w-4 h-4 text-cyan-400" /> },
    { title: "Sports Rehabilitation Camp", desc: "Motion Mechanics clinics organize voluntary wellness checkups and manual therapeutic education for physical athletes.", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&auto=format&fit=crop&q=80", icon: <Award className="w-4 h-4 text-purple-400" /> },
    { title: "Annual Retreat 2025", desc: "A joint get-together celebrating the merger of our design, software engineering, and clinical healthcare operations.", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&auto=format&fit=crop&q=80", icon: <Users className="w-4 h-4 text-pink-400" /> },
    { title: "Ecosystem Coffee Hours", desc: "Daily pauses where creatives, therapists, and engineers sync informally to share ideas.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80", icon: <Coffee className="w-4 h-4 text-yellow-400" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <span className="text-[10px] font-bold text-pink-400 uppercase tracking-widest block animate-pulse">
          Ecosystem Culture
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          Life at Purrfect Universe
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Take a look behind the scenes at our collaborative workspaces, learning programs, retreats, and clinics.
        </p>
      </div>

      {/* Culture Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {galleries.map((g) => (
          <div
            key={g.title}
            className="glass-panel rounded-2xl overflow-hidden group hover:border-pink-500/25 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Photo */}
              <div className="h-60 overflow-hidden relative">
                <img src={g.image} alt={g.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent opacity-65" />
              </div>
              
              {/* Description */}
              <div className="p-6">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                    {g.icon}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-pink-300 transition-colors">
                    {g.title}
                  </h3>
                </div>
                <p className="mt-4 text-xs sm:text-sm text-slate-450 leading-relaxed font-sans">
                  {g.desc}
                </p>
              </div>
            </div>

            {/* Card Verification footer */}
            <div className="px-6 pb-6 pt-2 text-[10px] text-slate-500 font-sans flex items-center justify-between border-t border-white/5">
              <span>Verified Album Point</span>
              <span>Purrfect Universe Media</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
