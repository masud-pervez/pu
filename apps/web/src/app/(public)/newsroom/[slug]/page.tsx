import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ArrowLeft, User, Calendar, Clock, Newspaper, ShieldCheck } from "lucide-react";

export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticleDetail({ params }: PageProps) {
  const { slug } = await params;

  // Fetch the article
  const article = await db.newsArticle.findUnique({
    where: { slug }
  });

  if (!article) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/newsroom"
          className="text-xs text-slate-400 hover:text-white inline-flex items-center group font-sans"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5 transform group-hover:-translate-x-0.5 transition-transform" />
          Back to Newsroom
        </Link>
      </div>

      {/* Article Header */}
      <header className="mb-8 space-y-4">
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest bg-purple-900/10 border border-purple-500/10 px-2.5 py-0.5 rounded-full inline-block">
          {article.category}
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-white leading-tight">
          {article.title}
        </h1>
        
        {/* Meta details */}
        <div className="flex flex-wrap items-center gap-6 pt-2 border-y border-white/5 py-4 text-xs text-slate-400 font-sans">
          <span className="flex items-center">
            <User className="w-4 h-4 text-cyan-400 mr-1.5" />
            <span>Published by: </span>
            <span className="text-white ml-1 font-semibold">{article.author}</span>
          </span>
          
          <span className="flex items-center">
            <Calendar className="w-4 h-4 text-purple-400 mr-1.5" />
            <span>Date: </span>
            <span className="text-white ml-1 font-semibold">
              {new Date(article.publishDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric"
              })}
            </span>
          </span>
          
          <span className="flex items-center">
            <Clock className="w-4 h-4 text-pink-400 mr-1.5" />
            <span>Read time: </span>
            <span className="text-white ml-1 font-semibold">{article.readingTime}</span>
          </span>
        </div>
      </header>

      {/* Featured Image */}
      <div className="rounded-2xl overflow-hidden mb-10 border border-white/10 shadow-xl h-64 sm:h-96">
        <img src={article.featuredImage} alt={article.title} className="w-full h-full object-cover" />
      </div>

      {/* Article Content */}
      <article className="prose prose-invert max-w-none text-slate-350 leading-relaxed font-sans text-sm sm:text-base space-y-6">
        {article.content.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </article>

      {/* Verification footer */}
      <div className="mt-16 pt-8 border-t border-white/5 flex items-center justify-between text-xs text-slate-500 font-sans">
        <span className="flex items-center">
          <ShieldCheck className="w-4 h-4 text-emerald-400 mr-1.5" />
          Verified Corporate Announcement
        </span>
        <span>Purrfect Universe Communications</span>
      </div>
    </div>
  );
}
