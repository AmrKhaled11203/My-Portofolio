"use client";

import { useEffect, useState, useRef } from "react";
import Lottie from "lottie-react";
import loadingData from "@/public/loading.json";
import gsap from "gsap";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Prevent scrolling while loading
    if (isLoading) {
      document.body.style.overflow = "hidden";
    }

    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            setIsLoading(false);
            document.body.style.overflow = "auto";
          },
        });

        // Exit animation
        tl.to(contentRef.current, {
          opacity: 0,
          y: -50,
          duration: 0.8,
          ease: "power3.inOut",
        })
        .to(containerRef.current, {
          yPercent: -100,
          duration: 1,
          ease: "expo.inOut",
        }, "-=0.4");
      }, containerRef);

      return () => ctx.revert();
    }, 2500); // Duration to show the lottie

    return () => clearTimeout(timer);
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-black flex items-center justify-center flex-col"
    >
      <div ref={contentRef} className="flex flex-col items-center gap-8">
        {/* Lottie Container */}
        <div className="w-64 h-64 md:w-80 md:h-80 grayscale group-hover:grayscale-0 transition-all duration-700">
          <Lottie
            animationData={loadingData}
            loop={true}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col items-center">
            <h2 className="text-4xl md:text-6xl font-display text-white italic tracking-tighter uppercase">
                Loading <span className="text-primary not-italic">Data</span>
            </h2>
            <div className="w-full h-1 bg-white/10 mt-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-primary animate-marquee w-1/2" />
            </div>
            <p className="mt-6 font-sans text-[10px] text-white/40 uppercase tracking-[0.5em] animate-pulse">
                Establishing Secure Connection...
            </p>
        </div>
      </div>

      {/* Decorative large background text */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full overflow-hidden whitespace-nowrap opacity-[0.03] pointer-events-none select-none">
        <span className="text-[120px] font-display text-white italic tracking-tighter uppercase inline-block leading-none">
          INITIALIZING • DEPLOYING • OPTIMIZING • BOLD • 
        </span>
      </div>
    </div>
  );
}
