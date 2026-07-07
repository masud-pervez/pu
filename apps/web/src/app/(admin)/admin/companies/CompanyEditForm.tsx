"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, Loader, CheckCircle } from "lucide-react";

interface Company {
  id: string;
  name: string;
  description: string;
  websiteUrl: string;
  contactEmail: string;
}

interface FormProps {
  company: Company;
  isEditable: boolean;
}

export default function CompanyEditForm({ company, isEditable }: FormProps) {
  const router = useRouter();
  const [desc, setDesc] = useState(company.description);
  const [webUrl, setWebUrl] = useState(company.websiteUrl);
  const [email, setEmail] = useState(company.contactEmail);
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEditable) return;
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/admin/companies", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: company.id,
          description: desc,
          websiteUrl: webUrl,
          contactEmail: email
        })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to update company");
      }

      setSuccess(true);
      router.refresh();
      setTimeout(() => setSuccess(false), 4000);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (!isEditable) {
    return (
      <div className="space-y-4 font-sans text-xs sm:text-sm">
        <div>
          <span className="font-semibold text-slate-500 block uppercase tracking-wider text-[10px]">Description</span>
          <p className="text-slate-350 mt-1 leading-relaxed">{company.description}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div>
            <span className="font-semibold text-slate-500 block uppercase tracking-wider text-[10px]">Website URL</span>
            <span className="text-slate-350">{company.websiteUrl}</span>
          </div>
          <div>
            <span className="font-semibold text-slate-500 block uppercase tracking-wider text-[10px]">Contact Email</span>
            <span className="text-slate-350">{company.contactEmail}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleUpdate} className="space-y-4 font-sans">
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-3 rounded-lg flex items-center">
          <CheckCircle className="w-4 h-4 mr-2" />
          Company details updated successfully!
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Corporate Description
        </label>
        <textarea
          required
          rows={3}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Website URL
          </label>
          <input
            type="url"
            required
            value={webUrl}
            onChange={(e) => setWebUrl(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Contact Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:bg-purple-700 text-xs font-semibold text-white shadow-lg cursor-pointer transition-colors"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 mr-1.5 animate-spin" />
              Saving Profile...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-1.5" />
              Save Changes
            </>
          )}
        </button>
      </div>
    </form>
  );
}
