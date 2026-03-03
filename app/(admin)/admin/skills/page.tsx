"use client";

import { useEffect, useState, useMemo } from "react";
import { getSkills, deleteSkill } from "@/app/Services/skills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function SkillsPage() {
  const [skills, setSkills] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await getSkills("");
      const data = Array.isArray(res.data) ? res.data : [];
      setSkills(data);
    } catch (err) {
      toast.error("Failed to fetch skills module.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to purge this skill module?")) return;
    try {
      await deleteSkill(id);
      toast.success("Skill module deleted.");
      fetchData();
    } catch (err) {
      toast.error("Cleanup failed.");
    }
  };

  const filtered = useMemo(() => {
    if (!search.trim()) return skills;
    return skills.filter(
      (s) =>
        s.name?.toLowerCase().includes(search.toLowerCase()) ||
        s.category?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [skills, search]);

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-white tracking-tight"
          >
            Expertise <span className="text-secondary italic">Registry</span>
          </motion.h2>
          <p className="text-slate-500 font-mono text-xs uppercase tracking-widest mt-1">
            Skill Management Interface
          </p>
        </div>
        <Link href="/admin/skills/new">
          <Button className="bg-secondary hover:bg-secondary/90 text-background-dark font-bold h-11 px-6 rounded-xl shadow-lg shadow-secondary/20 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            Add New Skill
          </Button>
        </Link>
      </header>

      <div className="relative group">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-secondary transition-colors">
          search
        </span>
        <Input
          className="w-full bg-surface/20 border border-white/5 hover:border-white/10 focus:border-secondary/50 focus:ring-secondary/20 transition-all rounded-2xl py-6 pl-12 pr-6 text-white placeholder:text-slate-600 outline-hidden border-none shadow-xl"
          placeholder="Filter skills by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-3xl bg-surface/10">
          <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-slate-500 font-mono text-xs tracking-widest uppercase">
            Querying components...
          </p>
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-surface/20 rounded-3xl border border-dashed border-white/10"
            >
              <span className="material-symbols-outlined text-white/5 text-5xl mb-4 block">
                database_off
              </span>
              <p className="text-slate-500 font-mono text-xs uppercase">
                No matching parameters found.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((s, index) => (
                <motion.div
                  key={s._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="bg-surface/30 border border-white/5 backdrop-blur-sm p-6 rounded-3xl group hover:border-white/10 transition-all shadow-xl flex flex-col relative overflow-hidden"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 overflow-hidden group-hover:scale-110 transition-transform">
                      {s.icon ? (
                        <img
                          src={`${process.env.NEXT_PUBLIC_API_URL}${s.icon}`}
                          className="w-full h-full object-contain p-2"
                          alt={s.name}
                        />
                      ) : (
                        <span className="text-xl font-bold text-secondary">
                          {s.name?.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <h3 className="font-bold text-white truncate leading-tight">
                        {s.name}
                      </h3>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
                        {s.category || "Skill"}
                      </p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <div className="flex justify-between text-[10px] font-mono mb-2 uppercase tracking-tighter">
                      <span className="text-slate-500">Efficiency Level</span>
                      <span className="text-secondary font-bold">
                        {s.level}%
                      </span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${s.level}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="bg-secondary h-full rounded-full shadow-[0_0_8px_rgba(0,255,255,0.3)]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center gap-2 mt-auto">
                    <Link href={`/admin/skills/${s._id}`} className="flex-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full h-9 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-all text-xs font-bold"
                      >
                        Configure
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-9 w-9 p-0 rounded-xl hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-all"
                      onClick={() => handleDelete(s._id)}
                    >
                      <span className="material-symbols-outlined text-sm">
                        delete
                      </span>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
