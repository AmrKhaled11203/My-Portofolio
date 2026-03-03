"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { getSettings, updateSettings } from "@/app/Services/setttings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { motion } from "framer-motion";

type FormValues = {
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  resumeUrl: string;
  github: string;
  linkedin: string;
  email: string;
  profilePic: any;
  bannerImage: any;
};

export default function SettingsPage() {
  const { register, handleSubmit, setValue } = useForm<FormValues>();
  const [isLoading, setIsLoading] = useState(true);
  const [currentProfile, setCurrentProfile] = useState("");
  const [currentBanner, setCurrentBanner] = useState("");

  useEffect(() => {
    getSettings()
      .then((res) => {
        const data = res.data || {};
        setValue("heroTitle", data.heroTitle || "");
        setValue("heroSubtitle", data.heroSubtitle || "");
        setValue("aboutText", data.aboutText || "");
        setValue("resumeUrl", data.resumeUrl || "");

        const social = data.socialLinks || [];
        setValue(
          "github",
          social.find((s: any) => s.name === "GitHub")?.url || "",
        );
        setValue(
          "linkedin",
          social.find((s: any) => s.name === "LinkedIn")?.url || "",
        );
        setValue(
          "email",
          social.find((s: any) => s.name === "Email")?.url || "",
        );

        setCurrentProfile(data.profilePic || "");
        setCurrentBanner(data.bannerImage || "");
        setIsLoading(false);
      })
      .catch((err) => {
        toast.error("Cloud synchronization failed.");
        setIsLoading(false);
      });
  }, [setValue]);

  const onSubmit = async (data: FormValues) => {
    try {
      const form = new FormData();
      form.append("heroTitle", data.heroTitle);
      form.append("heroSubtitle", data.heroSubtitle);
      form.append("aboutText", data.aboutText);
      form.append("resumeUrl", data.resumeUrl);

      const socialLinks = [
        { name: "GitHub", url: data.github },
        { name: "LinkedIn", url: data.linkedin },
        { name: "Email", url: data.email },
      ];
      form.append("socialLinks", JSON.stringify(socialLinks));

      if (data.profilePic?.[0]) form.append("profilePic", data.profilePic[0]);
      if (data.bannerImage?.[0])
        form.append("bannerImage", data.bannerImage[0]);

      await updateSettings(form);
      toast.success("System configuration updated.");

      getSettings().then((res) => {
        setCurrentProfile(res.data.profilePic || "");
        setCurrentBanner(res.data.bannerImage || "");
      });
    } catch (error) {
      toast.error("Failed to commit settings.");
    }
  };

  if (isLoading)
    return (
      <div className="py-20 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-3xl bg-surface/10">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">
          Accessing Control Unit...
        </p>
      </div>
    );

  return (
    <div className="space-y-10 pb-20">
      <header>
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-3xl font-bold text-white tracking-tight"
        >
          General <span className="text-primary italic">Settings</span>
        </motion.h2>
        <p className="text-slate-500 font-mono text-xs uppercase tracking-widest mt-1">
          Core Identity Configuration
        </p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
        {/* Assets Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface/30 rounded-3xl border border-white/5 overflow-hidden shadow-2xl relative"
        >
          <div className="h-48 bg-linear-to-r from-primary/10 to-secondary/10 relative  group">
            {currentBanner ? (
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL}${currentBanner}`}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
                alt="Banner"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 bg-black/40">
                <span className="material-symbols-outlined text-4xl mb-2">
                  image
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest">
                  No Banner Signal
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-black/0 hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer backdrop-blur-xs">
              <input
                type="file"
                {...register("bannerImage")}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-xl backdrop-blur-md">
                <span className="material-symbols-outlined text-white text-sm">
                  cloud_upload
                </span>
                <span className="text-white text-xs font-bold uppercase tracking-wider">
                  Update Banner
                </span>
              </div>
            </div>
          </div>

          <div className="px-8 pb-8 -mt-16 relative flex items-end justify-between">
            <div className="relative group">
              <div className="w-32 h-32 rounded-3xl border-8 border-background-dark bg-surface p-1 shadow-2xl overflow-hidden group-hover:border-primary/50 transition-all">
                {currentProfile ? (
                  <img
                    src={`${process.env.NEXT_PUBLIC_API_URL}${currentProfile}`}
                    className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform"
                    alt="Profile"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl bg-black/20 text-slate-600">
                    <span className="material-symbols-outlined text-4xl">
                      person
                    </span>
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center cursor-pointer rounded-3xl m-2 backdrop-blur-xs border border-white/20">
                <input
                  type="file"
                  {...register("profilePic")}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <span className="text-white text-[10px] font-bold uppercase tracking-widest leading-none text-center px-4">
                  Change Identity Image
                </span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">
                  Assets Online
                </span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface/30 p-8 rounded-3xl border border-white/5 space-y-8 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">
                text_fields
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">Hero Parameters</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] ml-1">
                Hero Title
              </label>
              <Input
                {...register("heroTitle")}
                placeholder="Agent Full Name"
                className="h-12 bg-white/5 border-white/10 rounded-2xl focus:border-primary/50 focus:ring-primary/20 text-white placeholder:text-slate-700 transition-all"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] ml-1">
                Hero Subtitle
              </label>
              <Input
                {...register("heroSubtitle")}
                placeholder="Functional Role (e.g. Senior Developer)"
                className="h-12 bg-white/5 border-white/10 rounded-2xl focus:border-primary/50 focus:ring-primary/20 text-white placeholder:text-slate-700 transition-all"
              />
            </div>
          </div>
        </motion.section>

        {/* Bio Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface/30 p-8 rounded-3xl border border-white/5 space-y-8 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary">
                description
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">Advanced Metadata</h3>
          </div>

          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] ml-1">
                Detailed Dossier (About Me)
              </label>
              <Textarea
                {...register("aboutText")}
                placeholder="Describe system capabilities and history..."
                className="min-h-[180px] bg-white/5 border-white/10 rounded-2xl focus:border-secondary/50 focus:ring-secondary/20 text-white placeholder:text-slate-700 p-4 transition-all resize-none"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] ml-1">
                Document Registry (Resume Link)
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 text-sm">
                  link
                </span>
                <Input
                  {...register("resumeUrl")}
                  placeholder="https://storage-bucket.com/resume.pdf"
                  className="h-12 bg-white/5 border-white/10 rounded-2xl pl-12 focus:border-secondary/50 focus:ring-secondary/20 text-white placeholder:text-slate-700 transition-all"
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Social Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface/30 p-8 rounded-3xl border border-white/5 space-y-8 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-amber-500">
                hub
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">Neural Connections</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] ml-1">
                Code Archive (GitHub)
              </label>
              <Input
                {...register("github")}
                placeholder="https://github.com/identity"
                className="h-12 bg-white/5 border-white/10 rounded-2xl focus:border-amber-500/50 focus:ring-amber-500/20 text-white placeholder:text-slate-700 transition-all"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] ml-1">
                Professional Mesh (LinkedIn)
              </label>
              <Input
                {...register("linkedin")}
                placeholder="https://linkedin.com/in/identity"
                className="h-12 bg-white/5 border-white/10 rounded-2xl focus:border-amber-500/50 focus:ring-amber-500/20 text-white placeholder:text-slate-700 transition-all"
              />
            </div>
            <div className="space-y-3 md:col-span-2">
              <label className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] ml-1">
                Protocol Contact (Email)
              </label>
              <Input
                {...register("email")}
                placeholder="identity@system.com"
                className="h-12 bg-white/5 border-white/10 rounded-2xl focus:border-amber-500/50 focus:ring-amber-500/20 text-white placeholder:text-slate-700 transition-all"
              />
            </div>
          </div>
        </motion.section>

        <div className="flex justify-end gap-3 sticky bottom-8 z-20">
          <Button
            type="submit"
            size="lg"
            className="px-10 h-14 bg-linear-to-r from-primary to-secondary text-background-dark font-bold text-sm uppercase tracking-widest rounded-2xl shadow-2xl shadow-primary/20 hover:scale-105 transition-all"
          >
            Commit All Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
