"use client";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useAuthGuard } from "@/app/hooks/authGuard";

export default function AdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  useAuthGuard();

  return (
    <div className="flex min-h-screen bg-background-dark text-white selection:bg-primary/30 relative overflow-hidden">
      {/* ─── Ambient Glows ─── */}
      <div className="fixed top-[-10%] right-[-5%] w-[30%] h-[30%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[20%] w-[35%] h-[35%] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <Sidebar />
      <div className="flex-1 flex flex-col relative z-10 overflow-x-hidden">
        <Topbar />
        <main className="p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
