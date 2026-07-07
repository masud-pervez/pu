"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Send, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="w-full bg-[#02000c] border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                Purrfect <span className="text-cyan-400">Universe</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed font-sans max-w-sm">
              One Universe. Multiple Companies. Shared Vision. Infinite Possibilities.
            </p>
            <p className="mt-2 text-xs text-slate-500 font-sans max-w-sm">
              Connecting software technology, patient care, research, and collaborative professional networks.
            </p>
            
            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Stay Updated</h4>
              <form onSubmit={handleSubscribe} className="mt-2 flex max-w-sm">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-l-lg px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white rounded-r-lg px-4 flex items-center justify-center cursor-pointer"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                </button>
              </form>
              {subscribed && (
                <p className="text-xs text-emerald-400 mt-2">Thank you! You have subscribed to our newsletter.</p>
              )}
            </div>
          </div>

          {/* Column 1: Universe */}
          <div>
            <h3 className="text-xs font-semibold text-purple-400 uppercase tracking-wider font-sans">Universe</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/about" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  About & Story
                </Link>
              </li>
              <li>
                <Link href="/vision-2030" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Vision 2030
                </Link>
              </li>
              <li>
                <Link href="/impact" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Impact & Stats
                </Link>
              </li>
              <li>
                <Link href="/life-at-universe" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Life at Universe
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Companies */}
          <div>
            <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider font-sans">Companies</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/companies/purrfect-software" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Purrfect Software
                </Link>
              </li>
              <li>
                <Link href="/companies/motion-mechanics" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Motion Mechanics
                </Link>
              </li>
              <li>
                <Link href="/companies" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Browse Directory
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Ecosystem & Contact */}
          <div>
            <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider font-sans">Ecosystem</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/leadership" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/members" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Members Directory
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Projects & Ventures
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between">
          <p className="text-xs text-slate-500 font-sans">
            &copy; {new Date().getFullYear()} Purrfect Universe. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/admin/login" className="text-xs text-slate-500 hover:text-cyan-400 transition-colors duration-150">
              Admin Portal
            </Link>
            <span className="text-slate-700">|</span>
            <span className="text-xs text-slate-500 font-sans">Designed for Future Growth</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
