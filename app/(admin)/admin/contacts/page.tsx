"use client";

import { useEffect, useState } from "react";
import { getContacts, deleteContact } from "@/app/Services/contacts";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await getContacts();
      setContacts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      toast.error("Failed to load message registry.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    if (
      !confirm("Are you sure you want to delete this transmission permanently?")
    )
      return;
    try {
      await deleteContact(id);
      toast.success("Message purged from logs.");
      fetchData();
    } catch (err) {
      toast.error("Purge failed.");
    }
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-3xl font-bold text-white tracking-tight"
          >
            Inbound <span className="text-amber-500 italic">Transmissions</span>
          </motion.h2>
          <p className="text-slate-500 font-mono text-xs uppercase tracking-widest mt-1">
            Portfolio Communications History
          </p>
        </div>
        <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-500 px-4 py-2 rounded-2xl text-xs font-mono uppercase tracking-widest leading-none">
          <span className="material-symbols-outlined text-sm">mail</span>
          {contacts.length} {contacts.length === 1 ? "Message" : "Messages"}{" "}
          Logged
        </div>
      </header>

      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-3xl bg-surface/10">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-slate-500 font-mono text-xs uppercase tracking-widest animate-pulse">
            Syncing signals...
          </p>
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          {contacts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-24 text-center bg-surface/20 rounded-3xl border border-dashed border-white/10"
            >
              <span className="material-symbols-outlined text-white/5 text-6xl mb-4 block">
                drafts
              </span>
              <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.2em]">
                Silence across all channels.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {contacts.map((c, index) => (
                <motion.div
                  key={c._id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-surface/30 border border-white/5 backdrop-blur-sm p-6 rounded-3xl group hover:border-white/10 transition-all shadow-xl relative overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 font-bold shadow-inner group-hover:scale-110 transition-transform">
                        {c.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-lg leading-tight">
                          {c.name}
                        </h3>
                        <p className="text-xs text-slate-500 font-mono mt-1 flex items-center gap-2">
                          <span className="material-symbols-outlined text-[10px]">
                            alternate_email
                          </span>
                          {c.email}
                        </p>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono uppercase tracking-widest md:text-right bg-white/5 md:bg-transparent px-3 py-1 rounded-full md:p-0">
                      {new Date(c.createdAt).toLocaleDateString()} /{" "}
                      {new Date(c.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>

                  <div className="mt-6 bg-black/40 p-6 rounded-2xl border border-white/5 text-slate-300 text-sm leading-relaxed relative overflow-hidden">
                    <span className="material-symbols-outlined absolute -right-2 -top-2 opacity-5 text-4xl transform rotate-12">
                      format_quote
                    </span>
                    {c.message}
                  </div>

                  <div className="mt-6 flex justify-end items-center gap-4">
                    <div className="h-0.5 flex-1 bg-linear-to-r from-transparent via-white/5 to-transparent" />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(c._id)}
                      className="h-10 rounded-xl px-4 hover:bg-rose-500/10 text-slate-500 hover:text-rose-500 border border-transparent hover:border-rose-500/20 transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                    >
                      <span className="material-symbols-outlined text-sm">
                        auto_delete
                      </span>
                      Archive Transmission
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
