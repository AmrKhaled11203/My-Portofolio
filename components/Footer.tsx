"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);

  const navLinks = [
    { href: "#", label: "Home" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  const socials = [
    {
      href: "https://github.com/AmrKhaled11203",
      icon: "code",
      label: "GitHub",
    },
    {
      href: "https://linkedin.com/in/amrkhaled11203",
      icon: "hub",
      label: "LinkedIn",
    },
    {
      href: "mailto:amrkhaled11203@gmail.com",
      icon: "mail",
      label: "Email",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer content fades + slides up as it enters viewport
      gsap.from(".footer-content", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      });

      // Large decorative text parallax — moves left slowly
      gsap.to(".footer-bg-text", {
        x: -200,
        ease: "none",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.3,
        },
      });

      // Social icons stagger in
      gsap.from(".footer-social", {
        scale: 0,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ".footer-socials-row",
          start: "top 90%",
        },
      });

    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-black border-t-bold border-white/5 py-24 px-4 overflow-hidden relative">
      <div className="footer-content max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h4 className="text-6xl font-display text-white mb-8 italic tracking-tighter">
              AMR<span className="text-primary not-italic">.KHALED</span>
            </h4>
            <p className="font-sans text-white/40 text-lg max-w-sm mb-10 leading-relaxed uppercase tracking-widest text-[12px]">
              Crafting high-velocity digital products with a focus on bold design and architectural excellence.
            </p>
            <div className="footer-socials-row flex gap-4">
              {socials.map((s) => (
                <a 
                  key={s.label}
                  href={s.href}
                  className="footer-social w-14 h-14 bg-white/5 border-bold border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black hover:border-black transition-all duration-300 shadow-bold"
                >
                  <span className="material-symbols-outlined text-2xl">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Nav Column */}
          <div>
            <h5 className="font-display text-[11px] text-white uppercase tracking-[0.4em] mb-10 opacity-40">Section Index</h5>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="font-display text-xl text-white hover:text-secondary italic transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location Column */}
          <div>
            <h5 className="font-display text-[11px] text-white uppercase tracking-[0.4em] mb-10 opacity-40">Base of Ops</h5>
            <p className="font-display text-xl text-white italic">CAIRO, EGYPT</p>
            <p className="font-sans text-xs text-white/30 uppercase tracking-[0.2em] mt-4">2025 ALL RIGHTS RESERVED</p>
            <div className="mt-10 pt-10 border-t border-white/10">
               <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-display text-white/40 uppercase tracking-widest">Available for hire</span>
               </div>
            </div>
          </div>

        </div>

        {/* Huge parallax background text */}
        <div className="relative h-20 select-none pointer-events-none">
          <p className="footer-bg-text absolute left-1/2 -translate-x-1/2 bottom-0 text-[180px] font-display text-white/[0.03] italic tracking-tighter leading-none whitespace-nowrap">
            DESIGNED TO BE BOLD
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
