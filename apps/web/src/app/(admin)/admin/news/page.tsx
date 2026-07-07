import React from "react";
import { getAdminSession } from "@/lib/session";
import { db } from "@/lib/db";
import { Newspaper, AlertOctagon } from "lucide-react";
import NewArticleForm from "./NewArticleForm";

export const revalidate = 0;

export default async function AdminNewsPage() {
  const session = await getAdminSession();
  if (!session) return null;

  // Check RBAC permissions: Only Super Admin and Content Manager can write
  const hasWriteAccess = ["Super Admin", "Content Manager"].includes(session.role);

  // Fetch articles
  const articles = await db.newsArticle.findMany({
    orderBy: { publishDate: "desc" }
  });

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-2xl text-white">Newsroom Management</h1>
        <p className="text-xs text-slate-400 font-sans mt-1">
          Publish announcements, product launch details, and ecosystem story updates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Columns: Create Form / Alert */}
        <div className="lg:col-span-2 space-y-8">
          {hasWriteAccess ? (
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-purple-500/10">
              <h3 className="font-display font-bold text-lg text-white mb-6">Publish a New Article</h3>
              <NewArticleForm />
            </div>
          ) : (
            <div className="glass-panel p-6 rounded-xl border border-white/5 bg-slate-950/20 text-center font-sans text-xs text-slate-450">
              <AlertOctagon className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
              Only Super Admins and Content Managers can publish new blog posts.
            </div>
          )}
        </div>

        {/* Right Column: Published list */}
        <div>
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-display font-bold text-lg text-white mb-6 flex items-center">
              <Newspaper className="w-5 h-5 text-purple-400 mr-2" />
              Published Updates ({articles.length})
            </h3>
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
              {articles.map((art) => (
                <div key={art.id} className="bg-white/5 border border-white/5 p-4 rounded-xl space-y-2 font-sans text-xs">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold bg-purple-900/10 text-purple-400 border border-purple-500/10 px-2 py-0.5 rounded">
                      {art.category}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {new Date(art.publishDate).toLocaleDateString()}
                    </span>
                  </div>
                  <h4 className="font-semibold text-white leading-snug">{art.title}</h4>
                  <p className="text-[10px] text-slate-400 font-sans line-clamp-2">{art.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
