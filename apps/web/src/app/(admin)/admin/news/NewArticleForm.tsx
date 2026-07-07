"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle, Loader, CheckCircle } from "lucide-react";

export default function NewArticleForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Company News");
  const [featuredImage, setFeaturedImage] = useState("https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80");
  const [author, setAuthor] = useState("Group Communications");
  const [readingTime, setReadingTime] = useState("3 min read");
  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/admin/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          featuredImage,
          author,
          readingTime,
          content
        })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to publish article");
      }

      setSuccess(true);
      setTitle("");
      setContent("");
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
          Article published successfully to the public newsroom!
        </div>
      )}

      <div>
        <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
          Article Title
        </label>
        <input
          type="text"
          required
          placeholder="Purrfect Universe Launches Rehab Track App"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Category */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 font-sans"
          >
            <option value="Company News" className="bg-[#030014]">Company News</option>
            <option value="Product Launch" className="bg-[#030014]">Product Launch</option>
            <option value="Events" className="bg-[#030014]">Events</option>
          </select>
        </div>

        {/* Featured Image URL */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Featured Image URL
          </label>
          <input
            type="url"
            required
            value={featuredImage}
            onChange={(e) => setFeaturedImage(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Author */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Author / Publisher
          </label>
          <input
            type="text"
            required
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
          />
        </div>

        {/* Reading Time */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
            Est. Reading Time
          </label>
          <input
            type="text"
            required
            value={readingTime}
            onChange={(e) => setReadingTime(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Content */}
      <div>
        <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
          Article Body Content
        </label>
        <textarea
          required
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Type the full body text here. Separate paragraphs with a blank line..."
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
              Publishing Article...
            </>
          ) : (
            <>
              <PlusCircle className="w-4 h-4 mr-1.5" />
              Publish Article
            </>
          )}
        </button>
      </div>
    </form>
  );
}
