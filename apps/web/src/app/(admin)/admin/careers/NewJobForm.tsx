"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle, Loader, CheckCircle } from "lucide-react";

interface Company {
  id: string;
  name: string;
}

interface FormProps {
  companies: Company[];
}

export default function NewJobForm({ companies }: FormProps) {
  const router = useRouter();
  const [position, setPosition] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [companyId, setCompanyId] = useState(companies[0]?.id || "");
  const [location, setLocation] = useState("Dhaka, Bangladesh");
  const [employmentType, setEmploymentType] = useState("Full-time");
  const [experience, setExperience] = useState("2+ years");
  const [responsibilitiesText, setResponsibilitiesText] = useState("");
  const [requirementsText, setRequirementsText] = useState("");
  const [benefitsText, setBenefitsText] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    // Split text inputs by newlines to form arrays
    const responsibilities = responsibilitiesText
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const requirements = requirementsText
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const benefits = benefitsText
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    if (responsibilities.length === 0 || requirements.length === 0 || benefits.length === 0) {
      setError("Please fill in responsibilities, requirements, and benefits (at least 1 item per list).");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/admin/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          position,
          department,
          companyId,
          location,
          employmentType,
          experience,
          responsibilities,
          requirements,
          benefits
        })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to post job");
      }

      setSuccess(true);
      setPosition("");
      setResponsibilitiesText("");
      setRequirementsText("");
      setBenefitsText("");
      router.refresh();
      setTimeout(() => setSuccess(false), 4000);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleCreate} className="space-y-4 font-sans text-xs sm:text-sm">
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-3 rounded-lg flex items-center">
          <CheckCircle className="w-4 h-4 mr-2" />
          Job post created and activated successfully!
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Position */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Job Position
          </label>
          <input
            type="text"
            required
            placeholder="Frontend Engineer"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
          />
        </div>

        {/* Company Select */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Assigned Company
          </label>
          <select
            value={companyId}
            onChange={(e) => setCompanyId(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-sans"
          >
            {companies.map((c) => (
              <option key={c.id} value={c.id} className="bg-[#030014] text-white">
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Department */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Department
          </label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-sans"
          >
            <option value="Engineering" className="bg-[#030014]">Engineering</option>
            <option value="Healthcare" className="bg-[#030014]">Healthcare</option>
            <option value="Management" className="bg-[#030014]">Management</option>
            <option value="Creative" className="bg-[#030014]">Creative</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Location
          </label>
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
          />
        </div>

        {/* Employment Type */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Employment Type
          </label>
          <select
            value={employmentType}
            onChange={(e) => setEmploymentType(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 font-sans"
          >
            <option value="Full-time" className="bg-[#030014]">Full-time</option>
            <option value="Internship" className="bg-[#030014]">Internship</option>
            <option value="Part-time" className="bg-[#030014]">Part-time</option>
          </select>
        </div>

        {/* Experience */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Experience Level
          </label>
          <input
            type="text"
            required
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>

      {/* Multiline Arrays inputs */}
      <div>
        <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
          Responsibilities (one item per line)
        </label>
        <textarea
          required
          rows={3}
          value={responsibilitiesText}
          onChange={(e) => setResponsibilitiesText(e.target.value)}
          placeholder="Develop user interfaces&#10;Write unit tests"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 resize-none font-sans"
        />
      </div>

      <div>
        <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
          Requirements (one item per line)
        </label>
        <textarea
          required
          rows={3}
          value={requirementsText}
          onChange={(e) => setRequirementsText(e.target.value)}
          placeholder="Proficiency in React&#10;Familiarity with Next.js"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 resize-none font-sans"
        />
      </div>

      <div>
        <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
          Benefits (one item per line)
        </label>
        <textarea
          required
          rows={3}
          value={benefitsText}
          onChange={(e) => setBenefitsText(e.target.value)}
          placeholder="Festival bonuses&#10;Study sponsorships"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 resize-none font-sans"
        />
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center px-4 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:bg-purple-700 text-xs font-semibold text-white shadow-lg cursor-pointer transition-colors"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 mr-1.5 animate-spin" />
              Publishing Vacancy...
            </>
          ) : (
            <>
              <PlusCircle className="w-4 h-4 mr-1.5" />
              Publish Vacancy
            </>
          )}
        </button>
      </div>
    </form>
  );
}
