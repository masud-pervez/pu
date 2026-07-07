"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldAlert, LogIn, Loader, Sparkles } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Invalid credentials");
      }

      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const autofill = (e: string, p: string) => {
    setEmail(e);
    setPassword(p);
  };

  const seedAccounts = [
    { name: "Super Admin", email: "superadmin@purrfect.universe", pass: "superadmin123" },
    { name: "PSL Admin", email: "psladmin@purrfect.universe", pass: "psladmin123" },
    { name: "MM Admin", email: "mmadmin@purrfect.universe", pass: "mmadmin123" },
    { name: "HR Manager", email: "hr@purrfect.universe", pass: "hr123" },
    { name: "Content Publisher", email: "content@purrfect.universe", pass: "content123" }
  ];

  return (
    <div className="min-h-screen bg-[#030014] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-[-10%] left-[50%] -translate-x-[50%] w-[800px] h-[400px] rounded-full bg-purple-900/10 blur-[100px] pointer-events-none" />
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 shadow-lg mb-4">
          <ShieldAlert className="w-6 h-6 text-white" />
        </div>
        <h2 className="font-display text-center text-3xl font-extrabold text-white">
          Ecosystem Admin Panel
        </h2>
        <p className="mt-2 text-center text-xs text-slate-400 font-sans">
          Centralized governance workspace for Purrfect Universe sister entities.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-4xl relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        {/* Left Card: Login Form */}
        <div className="glass-panel py-8 px-6 sm:px-8 rounded-2xl border border-white/5 shadow-2xl">
          <h3 className="font-display font-bold text-lg text-white mb-6">Staff Log In</h3>
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg mb-6 font-sans">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 font-sans">
                Corporate Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@purrfect.universe"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 font-sans">
                Access Token / Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-sm font-semibold text-white cursor-pointer shadow-lg shadow-purple-600/10 transition-colors"
            >
              {loading ? (
                <>
                  <Loader className="w-4 h-4 mr-2 animate-spin" />
                  Verifying Session...
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2" />
                  Authenticate
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Card: Testing seed accounts (Highly user-friendly) */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 mb-4">
              <Sparkles className="w-4.5 h-4.5" />
              <h4 className="text-sm font-semibold uppercase tracking-wider font-sans">Testing Accounts (RBAC)</h4>
            </div>
            <p className="text-xs text-slate-450 leading-relaxed font-sans mb-6">
              Click any profile button below to automatically fill in their login credentials. This allows you to inspect role scopes and permission locks instantly.
            </p>

            <div className="space-y-2">
              {seedAccounts.map((acc) => (
                <button
                  key={acc.name}
                  onClick={() => autofill(acc.email, acc.pass)}
                  className="w-full text-left bg-white/5 hover:bg-white/10 border border-white/5 p-3 rounded-xl flex items-center justify-between group transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-semibold text-white">{acc.name}</div>
                    <div className="text-[10px] text-slate-400 font-sans mt-0.5">{acc.email}</div>
                  </div>
                  <span className="text-[9px] text-cyan-400 group-hover:underline font-semibold uppercase tracking-widest font-sans">
                    Use Core
                  </span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="text-center pt-6 border-t border-white/5">
            <Link href="/" className="text-xs text-slate-500 hover:text-slate-300 font-sans">
              &larr; Back to Public Corporate Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
