"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Sparkles, Cpu, Shield, Users, Layers, TrendingUp, Calendar, HeartHandshake } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path: string) => pathname === path;
  const isGroupActive = (paths: string[]) => paths.some((p) => pathname.startsWith(p));

  const handleMouseEnter = (menuName: string) => {
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-5 h-5 text-white" />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-400 blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
                Purrfect <span className="text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">Universe</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 items-center h-full">
            {/* Home */}
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                isActive("/") ? "text-cyan-400 bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              Home
            </Link>

            {/* About Dropdown (Mega Menu) */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter("about")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isGroupActive(["/about", "/vision-2030", "/impact", "/life-at-universe"])
                    ? "text-purple-400 bg-white/5"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>Universe</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {activeMenu === "about" && (
                <div className="absolute top-[80%] left-0 w-80 mt-1 glass-panel p-4 rounded-xl shadow-2xl animate-fade-in border border-white/10">
                  <div className="grid gap-2">
                    <Link
                      href="/about"
                      className="flex items-start p-2 rounded-lg hover:bg-white/5 transition-colors duration-150"
                    >
                      <Layers className="w-5 h-5 text-purple-400 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-white">About & Philosophy</div>
                        <p className="text-xs text-slate-400 mt-0.5">Our Story, Values & Mission.</p>
                      </div>
                    </Link>
                    <Link
                      href="/vision-2030"
                      className="flex items-start p-2 rounded-lg hover:bg-white/5 transition-colors duration-150"
                    >
                      <TrendingUp className="w-5 h-5 text-cyan-400 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-white">Vision 2030</div>
                        <p className="text-xs text-slate-400 mt-0.5">Roadmap for global expansion.</p>
                      </div>
                    </Link>
                    <Link
                      href="/impact"
                      className="flex items-start p-2 rounded-lg hover:bg-white/5 transition-colors duration-150"
                    >
                      <Sparkles className="w-5 h-5 text-yellow-400 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-white">Impact & Achievements</div>
                        <p className="text-xs text-slate-400 mt-0.5">Key stats and corporate awards.</p>
                      </div>
                    </Link>
                    <Link
                      href="/life-at-universe"
                      className="flex items-start p-2 rounded-lg hover:bg-white/5 transition-colors duration-150"
                    >
                      <Calendar className="w-5 h-5 text-pink-400 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-white">Life at Universe</div>
                        <p className="text-xs text-slate-400 mt-0.5">Events, learning and team culture.</p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Companies Dropdown */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter("companies")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isGroupActive(["/companies"]) ? "text-purple-400 bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>Companies</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {activeMenu === "companies" && (
                <div className="absolute top-[80%] left-0 w-80 mt-1 glass-panel p-4 rounded-xl shadow-2xl animate-fade-in border border-white/10">
                  <div className="grid gap-2">
                    <Link
                      href="/companies/purrfect-software"
                      className="flex items-start p-2 rounded-lg hover:bg-white/5 transition-colors duration-150"
                    >
                      <Cpu className="w-5 h-5 text-cyan-400 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-white">Purrfect Software Ltd.</div>
                        <p className="text-xs text-slate-400 mt-0.5">Software and AI systems development.</p>
                      </div>
                    </Link>
                    <Link
                      href="/companies/motion-mechanics"
                      className="flex items-start p-2 rounded-lg hover:bg-white/5 transition-colors duration-150"
                    >
                      <HeartHandshake className="w-5 h-5 text-purple-400 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-white">Motion Mechanics</div>
                        <p className="text-xs text-slate-400 mt-0.5">Evidence-led patient rehab & clinics.</p>
                      </div>
                    </Link>
                    <Link
                      href="/companies"
                      className="block text-center text-xs text-cyan-400 hover:underline pt-2 border-t border-white/5"
                    >
                      Browse Company Directory →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* People & Projects Dropdown */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => handleMouseEnter("ecosystem")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isGroupActive(["/members", "/leadership", "/projects"])
                    ? "text-purple-400 bg-white/5"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>Ecosystem</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {activeMenu === "ecosystem" && (
                <div className="absolute top-[80%] left-0 w-80 mt-1 glass-panel p-4 rounded-xl shadow-2xl animate-fade-in border border-white/10">
                  <div className="grid gap-2">
                    <Link
                      href="/leadership"
                      className="flex items-start p-2 rounded-lg hover:bg-white/5 transition-colors duration-150"
                    >
                      <Shield className="w-5 h-5 text-indigo-400 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-white">Leadership</div>
                        <p className="text-xs text-slate-400 mt-0.5 font-sans">Ecosystem command hierarchy.</p>
                      </div>
                    </Link>
                    <Link
                      href="/members"
                      className="flex items-start p-2 rounded-lg hover:bg-white/5 transition-colors duration-150"
                    >
                      <Users className="w-5 h-5 text-emerald-400 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-white">Members Directory</div>
                        <p className="text-xs text-slate-400 mt-0.5">Professional ecosystem profiles.</p>
                      </div>
                    </Link>
                    <Link
                      href="/projects"
                      className="flex items-start p-2 rounded-lg hover:bg-white/5 transition-colors duration-150"
                    >
                      <Cpu className="w-5 h-5 text-orange-400 mr-3 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-white">Projects & Ventures</div>
                        <p className="text-xs text-slate-400 mt-0.5 font-sans">SaaS, clinical and research projects.</p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Newsroom */}
            <Link
              href="/newsroom"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                isActive("/newsroom") ? "text-cyan-400 bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              Newsroom
            </Link>

            {/* Careers */}
            <Link
              href="/careers"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                isActive("/careers") ? "text-cyan-400 bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              Careers
            </Link>

            {/* Contact */}
            <Link
              href="/contact"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                isActive("/contact") ? "text-cyan-400 bg-white/5" : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Action Button: Admin Panel Portal Link */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href="/admin/login"
              className="relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-xs font-semibold text-slate-200 rounded-lg group bg-gradient-to-br from-purple-600 to-cyan-500 group-hover:from-purple-600 group-hover:to-cyan-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-800 cursor-pointer mt-2"
            >
              <span className="relative px-4 py-2.5 transition-all ease-in duration-75 bg-[#030014] rounded-md group-hover:bg-opacity-0">
                Admin Panel
              </span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-white/5 animate-fade-in" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/"
              onClick={toggleMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-white/5"
            >
              Home
            </Link>
            <div className="border-t border-white/5 my-1" />
            <div className="px-3 py-1 text-xs font-semibold text-purple-400 uppercase tracking-wider">Universe</div>
            <Link
              href="/about"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              About & Story
            </Link>
            <Link
              href="/vision-2030"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Vision 2030
            </Link>
            <Link
              href="/impact"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Impact Stats
            </Link>
            <Link
              href="/life-at-universe"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Life at Universe
            </Link>
            
            <div className="border-t border-white/5 my-1" />
            <div className="px-3 py-1 text-xs font-semibold text-purple-400 uppercase tracking-wider">Companies</div>
            <Link
              href="/companies/purrfect-software"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Purrfect Software
            </Link>
            <Link
              href="/companies/motion-mechanics"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Motion Mechanics
            </Link>
            <Link
              href="/companies"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-cyan-400 hover:bg-white/5"
            >
              All Companies
            </Link>

            <div className="border-t border-white/5 my-1" />
            <div className="px-3 py-1 text-xs font-semibold text-purple-400 uppercase tracking-wider">Ecosystem</div>
            <Link
              href="/leadership"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Leadership
            </Link>
            <Link
              href="/members"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Members Directory
            </Link>
            <Link
              href="/projects"
              onClick={toggleMenu}
              className="block px-4 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Projects & Ventures
            </Link>

            <div className="border-t border-white/5 my-1" />
            <Link
              href="/newsroom"
              onClick={toggleMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-white/5"
            >
              Newsroom
            </Link>
            <Link
              href="/careers"
              onClick={toggleMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-white/5"
            >
              Careers
            </Link>
            <Link
              href="/contact"
              onClick={toggleMenu}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-white/5"
            >
              Contact
            </Link>
            <div className="pt-4 pb-2 px-3">
              <Link
                href="/admin/login"
                onClick={toggleMenu}
                className="block text-center w-full px-4 py-2 rounded-md text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-cyan-500"
              >
                Admin Panel
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
