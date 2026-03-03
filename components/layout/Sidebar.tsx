"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: "dashboard" },
  { name: "Projects", href: "/admin/projects", icon: "folder_open" },
  { name: "Skills", href: "/admin/skills", icon: "code_blocks" },
  { name: "Contacts", href: "/admin/contacts", icon: "mail" },
  { name: "Settings", href: "/admin/settings", icon: "settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-68 bg-surface/40 backdrop-blur-xl border-r border-white/5 flex flex-col p-6 h-screen sticky top-0 overflow-y-auto">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 rounded-lg bg-linear-to-br from-primary to-secondary flex items-center justify-center">
          <span className="material-symbols-outlined text-background-dark text-xl font-bold">
            terminal
          </span>
        </div>
        <h2 className="text-xl font-bold tracking-tighter text-white">
          Admin<span className="text-primary italic">.</span>
        </h2>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-xl ${
                    isActive
                      ? "text-primary"
                      : "text-slate-500 group-hover:text-primary transition-colors"
                  }`}
                >
                  {item.icon}
                </span>
                <span className="font-medium text-sm tracking-tight">
                  {item.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="active-nav"
                    className="ml-auto w-1 h-1 rounded-full bg-primary glow-magenta"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-4 py-6 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary">
              person
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-white leading-none mb-1">
              Administrator
            </p>
            <p className="text-[10px] text-slate-500 font-mono">System Root</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
