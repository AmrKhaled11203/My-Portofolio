"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/app/Services/auth";
import { setToken } from "@/app/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await login({ email, password });
      setToken(res.data.token);
      toast.success("Identity verified. Welcome back.");
      router.push("/admin");
    } catch {
      toast.error("Access denied. Invalid credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-background-dark selection:bg-primary/30">
      {/* ─── Ambient Glows ─── */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 w-full max-w-md px-4"
      >
        <Card className="p-8 border-white/5 bg-surface/40 backdrop-blur-2xl shadow-2xl rounded-3xl relative overflow-hidden">
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-primary/20 rounded-tr-3xl" />

          <div className="flex flex-col items-center mb-10">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="w-16 h-16 rounded-2xl bg-linear-to-br from-primary to-secondary flex items-center justify-center mb-6 shadow-lg shadow-primary/20"
            >
              <span className="material-symbols-outlined text-background-dark text-3xl font-bold">
                shield
              </span>
            </motion.div>
            <h2 className="text-3xl font-bold tracking-tighter text-white text-center">
              Authentication
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-mono uppercase tracking-widest">
              Digital Terminal v1.0
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest ml-1">
                Identity
              </label>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary/50 focus:ring-primary/20 text-white placeholder:text-slate-600"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest ml-1">
                Passkey
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Secure Password"
                className="h-12 bg-white/5 border-white/10 rounded-xl focus:border-primary/50 focus:ring-primary/20 text-white placeholder:text-slate-600"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all shadow-lg shadow-primary/20 group relative overflow-hidden"
            >
              {isLoading ? (
                <span className="flex items-center gap-2 m-auto">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying...
                </span>
              ) : (
                "Authorize Access"
              )}
            </Button>

            <div className="pt-4 flex flex-col items-center gap-4">
              <div className="h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent" />
              <button
                type="button"
                className="text-slate-500 hover:text-secondary text-xs font-mono transition-colors group flex items-center gap-2"
                onClick={() => router.push("/admin/register")}
              >
                New authorized user?{" "}
                <span className="text-secondary/80 group-hover:text-secondary transition-colors underline decoration-secondary/30 underline-offset-4">
                  Register Account
                </span>
              </button>
            </div>
          </form>
        </Card>

        <p className="mt-8 text-center text-slate-600 text-[10px] font-mono uppercase tracking-[0.2em]">
          Security Tier 3 Override Active
        </p>
      </motion.div>
    </div>
  );
}
