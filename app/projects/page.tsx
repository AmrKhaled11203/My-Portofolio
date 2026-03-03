"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { projectService } from "@/services/projectService";
import { Project } from "@/types/project";
import ProjectCard from "@/components/ProjectCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { heroStagger, heroItem, fadeUp } from "@/lib/animations";
import { PaginationControls } from "@/components/ui/PaginationControls";

export default function ProjectsPage() {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    console.log("Archive: Fetching from", process.env.NEXT_PUBLIC_API_URL);
    const fetchProjects = async () => {
      try {
        const data = await projectService.getAllProjects();
        console.log("Archive: Fetched", data.length, "items");
        // Sort featured projects to the top, then by date (or implementation order)
        const sortedData = [...data].sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        });
        setAllProjects(sortedData);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const totalPages = Math.ceil(allProjects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProjects = allProjects.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  return (
    <>
      <Navbar />
      <main className="relative pt-28 pb-24 px-4 min-h-screen code-grid">
        {/* Ambient glows */}
        <div className="fixed top-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="fixed bottom-1/4 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          {/* ─── Animated Page Header ─── */}
          <motion.div
            className="mb-16"
            variants={heroStagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={heroItem}
              className="flex items-center gap-2 text-primary font-mono text-xs mb-4"
            >
              <Link
                href="/"
                className="hover:text-primary/60 transition-colors"
              >
                ~/home
              </Link>
              <span className="text-slate-600">/</span>
              <span>projects</span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="text-5xl md:text-7xl font-bold tracking-tighter mb-4"
            >
              Project{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                Archive
              </span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="text-slate-400 max-w-xl leading-relaxed mb-6"
            >
              A complete catalogue of things I&apos;ve built — from freelance
              e-commerce platforms to bilingual apps. More projects are added
              regularly.
            </motion.p>

            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500"
            >
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                {loading
                  ? "querying..."
                  : `${allProjects.length} total projects`}
              </span>
              {!loading && (
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  {Math.min(itemsPerPage, allProjects.length)} per page
                </span>
              )}
              <span>hover card → scroll preview</span>
            </motion.div>
          </motion.div>

          {/* 🔍 Dynamic Body Content */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 border border-dashed border-white/5 rounded-2xl bg-surface/5">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full mb-4"
              />
              <p className="text-slate-500 font-mono text-sm tracking-tighter animate-pulse">
                establishing connection to database...
              </p>
            </div>
          ) : allProjects.length > 0 ? (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div>
                  <p className="text-[10px] font-mono text-primary uppercase tracking-widest mb-1">
                    ls -la ./all-work
                  </p>
                  <h2 className="text-2xl font-bold">Project Library</h2>
                </div>
                <div className="h-px grow bg-primary/15" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {paginatedProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    variant="featured"
                  />
                ))}
              </div>

              {/* Pagination Controls */}
              <div className="flex flex-col items-center gap-6 pt-10 border-t border-white/5">
                <PaginationControls
                  page={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }}
                />
                <p className="text-[10px] font-mono text-slate-600 uppercase tracking-[0.2em]">
                  page {currentPage} of {totalPages}
                </p>
              </div>
            </motion.div>
          ) : (
            /* Empty state (Success, but no data) */
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="border border-dashed border-white/10 rounded-xl p-12 text-center bg-surface/10"
            >
              <span className="material-symbols-outlined text-5xl text-white/10 mb-4 block">
                database_off
              </span>
              <p className="text-slate-400 font-bold mb-2 uppercase tracking-wide">
                Warehouse Empty
              </p>
              <p className="text-slate-600 font-mono text-xs max-w-xs mx-auto mb-6">
                The connection is active, but no projects were found in your
                portfolio database.
              </p>
              <Link
                href="/admin/projects/new"
                className="px-6 py-2 bg-primary/20 hover:bg-primary/30 border border-primary/40 text-primary text-xs font-mono rounded-lg transition-all"
              >
                + Add First Project
              </Link>
            </motion.div>
          )}

          {/* Back to home */}
          <div className="flex justify-center mt-20">
            <motion.div
              whileHover={{ x: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                href="/"
                className="group flex items-center gap-2 text-sm font-mono text-slate-500 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">
                  arrow_back
                </span>
                Back to home
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
