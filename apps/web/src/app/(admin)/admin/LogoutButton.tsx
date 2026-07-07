"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Loader } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/logout", {
        method: "POST"
      });
      if (res.ok) {
        router.push("/admin/login");
        router.refresh();
      }
    } catch (e) {
      console.error("❌ Logout failed", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer disabled:opacity-50"
    >
      {loading ? (
        <Loader className="w-4.5 h-4.5 animate-spin" />
      ) : (
        <LogOut className="w-4.5 h-4.5" />
      )}
      <span>{loading ? "Ending Session..." : "Log Out Staff"}</span>
    </button>
  );
}
