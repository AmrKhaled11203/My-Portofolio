"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/app/Services/auth";
import { setToken } from "@/app/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await register({ name, email, password });
      setToken(res.data.token);
      toast.success("Identity registered. Welcome to the system.");
      router.push("/admin");
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          "Registration failed. Verification error.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-background-dark selection:bg-primary/30">
      {/* ─── Ambient Glows ─── */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="z-10 w-full max-w-md px-4"
      >
        <Card className="p-8 border-white/5 bg-surface/40 backdrop-blur-2xl shadow-2xl rounded-3xl relative overflow-hidden">
          {/* Decorative Corner */}
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b border-l border-secondary/20 rounded-bl-3xl" />

          <div className="flex flex-col items-center mb-10">
            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              className="w-16 h-16 rounded-2xl bg-linear-to-br from-secondary to-primary flex items-center justify-center mb-6 shadow-lg shadow-secondary/20"
            >
              <span className="material-symbols-outlined text-background-dark text-3xl font-bold">
                person_add
              </span>
            </motion.div>
            <h2 className="text-3xl font-bold tracking-tighter text-white text-center">
              New Identity
            </h2>
            <p className="text-slate-500 text-sm mt-2 font-mono uppercase tracking-widest">
              Digital Registry v1.0
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest ml-1">
                Full Name
              </label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Agent Name"
                className="h-11 bg-white/5 border-white/10 rounded-xl focus:border-secondary/50 focus:ring-secondary/20 text-white placeholder:text-slate-600"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="identity@system.com"
                className="h-11 bg-white/5 border-white/10 rounded-xl focus:border-secondary/50 focus:ring-secondary/20 text-white placeholder:text-slate-600"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest ml-1">
                Secure Passkey
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 characters"
                className="h-11 bg-white/5 border-white/10 rounded-xl focus:border-secondary/50 focus:ring-secondary/20 text-white placeholder:text-slate-600"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-secondary hover:bg-secondary/90 text-background-dark font-bold rounded-xl transition-all shadow-lg shadow-secondary/20 mt-4 group"
            >
              {isLoading ? (
                <span className="flex items-center gap-2 m-auto text-background-dark">
                  <span className="w-4 h-4 border-2 border-background-dark/30 border-t-background-dark rounded-full animate-spin" />
                  Processing...
                </span>
              ) : (
                "Create Credentials"
              )}
            </Button>

            <div className="pt-4 flex flex-col items-center gap-4">
              <div className="h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent" />
              <button
                type="button"
                className="text-slate-500 hover:text-primary text-xs font-mono transition-colors group flex items-center gap-2"
                onClick={() => router.push("/admin/login")}
              >
                Already registered?{" "}
                <span className="text-primary/80 group-hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4">
                  Authenticate Identity
                </span>
              </button>
            </div>
          </form>
        </Card>

        <p className="mt-8 text-center text-slate-600 text-[10px] font-mono uppercase tracking-[0.2em]">
          End-to-End Encryption Enabled
        </p>
      </motion.div>
    </div>
  );
}
