import React from "react";
import Link from "next/link";
import { db } from "@/lib/db";
import { ChevronRight, Calendar, User, Clock, Newspaper } from "lucide-react";

export const revalidate = 0;

interface PageProps {
  searchParams: Promise<{ cat?: string }>;
}

export default async function NewsroomPage({ searchParams }: PageProps) {
  const { cat } = await searchParams;
  const activeCat = cat || "All";

  // Fetch article categories
  const categories = ["All", "Company News", "Product Launch", "Events"];

  // Fetch newsroom articles
  const articles = await db.newsArticle.findMany({
    where: activeCat === "All" ? undefined : { category: activeCat },
    orderBy: { publishDate: "desc" }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">
          Corporate Publications
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
          The Newsroom
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed font-sans">
          Keep pace with our corporate announcements, tech-health mergers, software releases, and group expansions.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-10 max-w-xl mx-auto">
        {categories.map((c) => (
          <Link
            key={c}
            href={c === "All" ? "/newsroom" : `/newsroom?cat=${c}`}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              activeCat === c
                ? "bg-purple-600 border-purple-500 text-white shadow-lg"
                : "glass-panel border-white/5 text-slate-400 hover:text-white"
            }`}
          >
            {c === "All" ? "All Updates" : c}
          </Link>
        ))}
      </div>

      {/* Articles list */}
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {articles.map((article) => (
            <div
              key={article.id}
              className="glass-panel rounded-2xl overflow-hidden group hover:border-purple-500/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="h-56 overflow-hidden relative">
                  <img src={article.featuredImage} alt={article.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent opacity-60" />
                </div>
                
                {/* Info */}
                <div className="p-6">
                  <span className="text-[9px] font-bold text-purple-400 uppercase tracking-widest bg-purple-900/10 border border-purple-500/10 px-2.5 py-0.5 rounded-full inline-block">
                    {article.category}
                  </span>
                  
                  <h3 className="font-display font-bold text-xl text-white mt-3 leading-snug group-hover:text-cyan-300 transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed font-sans line-clamp-3">
                    {article.content}
                  </p>
                </div>
              </div>

              {/* Footer Meta */}
              <div className="px-6 pb-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-4 text-[10px] text-slate-500 font-sans">
                  <span className="flex items-center">
                    <User className="w-3 h-3 text-cyan-400 mr-1" />
                    {article.author}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 text-purple-400 mr-1" />
                    {article.readingTime}
                  </span>
                </div>
                <Link
                  href={`/newsroom/${article.slug}`}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center group/btn cursor-pointer"
                >
                  Read Full Post
                  <ChevronRight className="w-3.5 h-3.5 ml-0.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-panel rounded-2xl max-w-xl mx-auto">
          <p className="text-sm text-slate-500">No announcements found in the {activeCat} category.</p>
        </div>
      )}
    </div>
  );
}
