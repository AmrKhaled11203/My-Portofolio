"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import HeroData from "@/public/Hero.json";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lottieRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text parallax — drifts down and fades
      gsap.to(textRef.current, {
        y: 200,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Lottie counter-parallax — rises up
      gsap.to(lottieRef.current, {
        y: -100,
        scale: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      // Decorative orbs — each at different speed
      gsap.utils.toArray<HTMLElement>(".hero-orb").forEach((orb) => {
        const speed = Number(orb.dataset.speed) || 100;
        gsap.to(orb, {
          y: -speed,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });

      // Decorative parallax shapes
      gsap.utils.toArray<HTMLElement>(".hero-shape").forEach((shape) => {
        const speed = Number(shape.dataset.speed) || 80;
        const rotate = Number(shape.dataset.rotate) || 0;
        gsap.to(shape, {
          y: -speed,
          rotation: rotate,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });

      // Horizontal divider grows in from center
      gsap.fromTo(".hero-divider", 
        { scaleX: 0 }, 
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "60% 60%",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center px-4 overflow-hidden bold-grid"
    >
      {/* Parallax background orbs */}
      <div 
        data-speed="250"
        className="hero-orb absolute top-[5%] -left-32 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[150px] pointer-events-none" 
      />
      <div 
        data-speed="180"
        className="hero-orb absolute bottom-[5%] -right-32 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-[150px] pointer-events-none" 
      />
      <div 
        data-speed="120"
        className="hero-orb absolute top-[40%] left-[50%] w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" 
      />

      {/* Floating geometric shapes for depth */}
      <div data-speed="300" data-rotate="180" className="hero-shape absolute top-[15%] right-[15%] w-16 h-16 border-bold border-primary/20 rotate-45 pointer-events-none" />
      <div data-speed="200" data-rotate="-90" className="hero-shape absolute bottom-[25%] left-[10%] w-10 h-10 bg-secondary/10 pointer-events-none" />
      <div data-speed="350" data-rotate="270" className="hero-shape absolute top-[60%] right-[5%] w-6 h-6 bg-primary/20 rotate-12 pointer-events-none" />
      <div data-speed="150" data-rotate="-180" className="hero-shape absolute top-[20%] left-[40%] w-3 h-3 bg-white/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-20">
        {/* Left: text content */}
        <div ref={textRef} className="relative z-10">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-3 px-4 py-2 bg-white text-black font-display text-[10px] uppercase tracking-[0.2em] mb-8 border-bold border-black shadow-bold-primary"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-black" />
            </span>
            Direct Hire Available
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-9xl font-display leading-[0.85] tracking-tighter mb-6 text-white"
          >
            AMR
            <br />
            <span className="text-secondary italic underline decoration-primary decoration-[12px] underline-offset-8">
              KHALED
            </span>
          </motion.h1>

          {/* Role */}
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.4 }}
             className="flex items-center gap-4 mb-8"
          >
            <div className="h-[2px] w-12 bg-primary" />
            <span className="font-display text-xl md:text-2xl text-white/80 uppercase tracking-widest">
              Full Stack developer
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-white/60 max-w-xl mb-12 font-sans font-medium leading-relaxed"
          >
            Building high-performance MERN applications with a focus on 
            <span className="text-white italic"> bold design </span> 
            and <span className="text-white italic"> seamless architecture</span>.
          </motion.p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-6">
            <motion.button
              onClick={scrollToProjects}
              whileHover={{ scale: 1.05, translate: "4px 4px", boxShadow: "0px 0px 0px 0px var(--color-primary)" }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-primary text-black font-display rounded-none transition-all border-bold border-black shadow-bold text-sm tracking-widest uppercase flex items-center gap-3"
            >
              Projects
              <span className="material-symbols-outlined text-[20px]">arrow_outward</span>
            </motion.button>
            
            <div className="flex gap-4">
              <motion.a
                href="https://linkedin.com/in/amrkhaled11203"
                target="_blank"
                whileHover={{ y: -4, color: "var(--color-secondary)" }}
                className="p-4 border-bold border-white/20 text-white hover:border-secondary transition-all"
              >
                <span className="font-display text-xs uppercase tracking-widest">In</span>
              </motion.a>
              <motion.a
                href="https://github.com/AmrKhaled11203"
                target="_blank"
                whileHover={{ y: -4, color: "var(--color-primary)" }}
                className="p-4 border-bold border-white/20 text-white hover:border-primary transition-all"
              >
                <span className="font-display text-xs uppercase tracking-widest">Git</span>
              </motion.a>
            </div>
          </div>
        </div>

        {/* Right: Lottie */}
        <motion.div
          ref={lottieRef}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="relative flex justify-center items-center h-[500px]"
        >
          <div className="absolute inset-0 bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
          <div className="relative z-10 w-full h-full border-bold border-white/10 p-4 bg-white/5 backdrop-blur-sm grayscale hover:grayscale-0 transition-all duration-700">
             <Lottie animationData={HeroData} loop className="w-full h-full object-contain" />
          </div>
          <div className="absolute top-10 right-10 w-full h-full border-bold border-secondary/30 -z-10 translate-x-8 translate-y-8" />
        </motion.div>
      </div>

      {/* Horizontal divider that expands on scroll */}
      <div className="hero-divider absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent origin-center" />

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <span className="font-display text-[10px] uppercase tracking-[0.3em] text-white/40 vertical-text py-4">Scroll</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 48] }} 
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-primary" 
            />
          </div>
      </div>
    </section>
  );
};

export default Hero;
