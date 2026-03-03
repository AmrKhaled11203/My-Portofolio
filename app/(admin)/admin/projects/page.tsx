"use client";

import { useEffect, useState, useMemo } from "react";
import { getProjects, deleteProject } from "@/app/Services/projects";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await getProjects("");
      const data = Array.isArray(res.data) ? res.data : [];
      setProjects(data);
    } catch (err) {
      toast.error("Failed to fetch project registry.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    if (
      !confirm(
        "Are you sure you want to delete this project? This action cannot be undone.",
      )
    )
      return;
    try {
      await deleteProject(id);
      toast.success("Project purged from database.");
      fetchData();
    } catch (err) {
      toast.error("Deletion failed.");
    }
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return projects;
    return projects.filter((p) =>
      p.title?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [projects, search]);

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-white tracking-tight"
          >
            Project <span className="text-primary italic">Archive</span>
          </motion.h2>
          <p className="text-slate-500 font-mono text-xs uppercase tracking-widest mt-1">
            Management Interface
          </p>
        </div>

        <Link href="/admin/projects/new">
          <Button className="bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            Create New Project
          </Button>
        </Link>
      </header>

      <div className="relative group">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors">
          search
        </span>
        <input
          className="w-full bg-surface/20 border border-white/5 hover:border-white/10 focus:border-primary/50 focus:ring-primary/20 transition-all rounded-2xl py-4 pl-12 pr-6 text-white placeholder:text-slate-600 outline-hidden"
          placeholder="Filter modules by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-3xl bg-surface/10">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-slate-500 font-mono text-xs">
              Querying database...
            </p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((p, index) => (
                <motion.div
                  key={p._id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-surface/30 border border-white/5 backdrop-blur-sm p-5 rounded-2xl flex items-center justify-between group hover:border-white/10 transition-all shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-linear-to-br from-white/5 to-white/[0.02] flex items-center justify-center border border-white/5">
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">
                        deployed_code
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-white tracking-tight">
                        {p.title}
                      </h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] font-mono text-slate-500 uppercase">
                          ID: {p._id?.substring(0, 8)}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-slate-700" />
                        <span className="text-[10px] font-mono text-emerald-500 uppercase">
                          Deployed
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link href={`/admin/projects/${p._id}`}>
                      <Button
                        variant="ghost"
                        className="h-10 w-10 p-0 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all"
                      >
                        <span className="material-symbols-outlined text-lg">
                          edit
                        </span>
                      </Button>
                    </Link>
                    <Button
                      onClick={() => handleDelete(p._id)}
                      variant="ghost"
                      className="h-10 w-10 p-0 rounded-xl hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-all"
                    >
                      <span className="material-symbols-outlined text-lg">
                        delete
                      </span>
                    </Button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="py-20 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-3xl bg-surface/10">
                <span className="material-symbols-outlined text-white/5 text-5xl mb-4">
                  search_off
                </span>
                <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">
                  No matching records found.
                </p>
              </div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
