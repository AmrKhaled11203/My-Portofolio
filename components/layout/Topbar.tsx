"use client";

import { useRouter } from "next/navigation";
import { clearToken } from "@/app/lib/auth";
import { motion } from "framer-motion";

export default function Topbar() {
  const router = useRouter();

  return (
    <div className="bg-surface/20 backdrop-blur-md border-b border-white/5 px-8 py-4 flex justify-between items-center sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <h1 className="font-bold text-lg tracking-tight text-white/90">
          Admin{" "}
          <span className="text-slate-500 font-light">/ Control Center</span>
        </h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-emerald-500 uppercase">
            Server Online
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 text-rose-500 hover:text-rose-400 bg-rose-500/5 hover:bg-rose-500/10 px-4 py-1.5 rounded-lg border border-rose-500/20 transition-all text-sm font-medium"
          onClick={() => {
            clearToken();
            router.push("/admin/login");
          }}
        >
          <span className="material-symbols-outlined text-sm">logout</span>
          Logout
        </motion.button>
      </div>
    </div>
  );
}
