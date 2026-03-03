"use client";

import { motion } from "framer-motion";

const stats = [
  {
    label: "Total Projects",
    value: "12",
    icon: "folder_open",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Contact Requests",
    value: "48",
    icon: "mail",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    label: "Skill Modules",
    value: "24",
    icon: "code_blocks",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    label: "System Uptime",
    value: "99.9%",
    icon: "bolt",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-10">
      <header>
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold tracking-tight text-white mb-2"
        >
          System{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
            Overview
          </span>
        </motion.h2>
        <p className="text-slate-500 font-mono text-sm uppercase tracking-widest">
          Digital Command Center Terminal
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-2xl bg-surface/30 border border-white/5 backdrop-blur-sm group hover:border-white/10 transition-colors"
          >
            <div
              className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
            >
              <span className="material-symbols-outlined">{stat.icon}</span>
            </div>
            <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-1">
              {stat.label}
            </p>
            <p className="text-3xl font-bold text-white tracking-tighter">
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 p-8 rounded-3xl bg-surface/30 border border-white/5 backdrop-blur-sm min-h-[400px] flex flex-col"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                analytics
              </span>
              Recent Activity
            </h3>
            <button className="text-[10px] font-mono text-primary uppercase border border-primary/20 bg-primary/5 px-3 py-1 rounded-full hover:bg-primary/10 transition-colors">
              View All Logs
            </button>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-2xl bg-black/20">
            <span className="material-symbols-outlined text-white/5 text-6xl mb-4">
              monitoring
            </span>
            <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">
              Establishing Neural Connection...
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-8 rounded-3xl bg-linear-to-br from-primary/10 to-secondary/10 border border-white/5 backdrop-blur-sm"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">
              memory
            </span>
            System Status
          </h3>

          <div className="space-y-6">
            {[
              { label: "CPU Usage", val: 12, color: "bg-emerald-500" },
              { label: "Memory Allocation", val: 45, color: "bg-primary" },
              { label: "Storage Capacity", val: 78, color: "bg-secondary" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-[10px] font-mono text-slate-400 uppercase mb-2">
                  <span>{item.label}</span>
                  <span>{item.val}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.val}%` }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-4 rounded-xl bg-black/30 border border-white/5 text-[10px] font-mono text-slate-500 space-y-2">
            <p className="text-emerald-500">&gt; Kernel v6.8.0-ready</p>
            <p>&gt; Security protocol encrypted</p>
            <p>&gt; Node distribution synced</p>
            <p className="animate-pulse">&gt; _</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
