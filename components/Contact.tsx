"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactService } from "@/services/contactService";
import { toast } from "sonner";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading parallax — slides in from left
      gsap.from(".contact-heading", {
        x: -120,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-heading",
          start: "top 85%",
        },
      });

      // Contact info cards — stagger in from left
      gsap.utils.toArray<HTMLElement>(".contact-card").forEach((card, i) => {
        gsap.from(card, {
          x: -60,
          opacity: 0,
          duration: 0.7,
          delay: i * 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
          },
        });
      });

      // Form container — slides in from right
      gsap.from(".contact-form-container", {
        x: 80,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-form-container",
          start: "top 80%",
        },
      });

      // Background number parallax
      gsap.to(".contact-bg-number", {
        y: -160,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      // Floating shapes
      gsap.utils.toArray<HTMLElement>(".contact-shape").forEach((shape) => {
        const speed = Number(shape.dataset.speed) || 100;
        gsap.to(shape, {
          y: -speed,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });

      // Glow orb parallax
      gsap.to(".contact-glow", {
        y: -80,
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading("Sending message...");

    try {
      await contactService.sendMessage(formData);
      toast.success("Message sent successfully!", { id: toastId });
      setFormData({ name: "", email: "", message: "" });
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to send message.", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const contactOptions = [
    {
      href: "mailto:amrkhaled11203@gmail.com",
      icon: "mail",
      label: "Email",
      value: "amrkhaled11203@gmail.com",
      color: "primary",
    },
    {
      href: "https://linkedin.com/in/amrkhaled11203",
      icon: "hub",
      label: "LinkedIn",
      value: "amrkhaled11203",
      color: "secondary",
    },
    {
      href: "https://github.com/AmrKhaled11203",
      icon: "code",
      label: "GitHub",
      value: "AmrKhaled11203",
      color: "white",
    },
  ];

  return (
    <section ref={sectionRef} className="py-32 px-4 bg-background-dark overflow-hidden relative" id="contact">
      {/* Parallax background number */}
      <div className="contact-bg-number absolute -top-20 -left-10 text-[25vw] font-display text-white/[0.02] pointer-events-none select-none italic leading-none">
        04
      </div>

      {/* Floating shapes */}
      <div data-speed="200" className="contact-shape absolute top-[12%] right-[12%] w-16 h-16 border-bold border-secondary/15 rotate-45 pointer-events-none" />
      <div data-speed="150" className="contact-shape absolute bottom-[25%] left-[5%] w-8 h-8 bg-primary/10 pointer-events-none" />
      <div data-speed="280" className="contact-shape absolute top-[65%] right-[30%] w-5 h-5 bg-white/5 rotate-12 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* Left Side: Info */}
          <div>
            <div className="contact-heading mb-16">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[3px] w-12 bg-secondary" />
                <span className="font-display text-xs tracking-[0.4em] text-secondary uppercase">Connection</span>
              </div>
              <h3 className="text-7xl md:text-9xl font-display text-white mb-8 italic leading-[0.85]">
                LET&apos;S <br /> <span className="text-primary not-italic underline decoration-secondary decoration-[10px] underline-offset-[12px]">COLLABORATE</span>
              </h3>
              <p className="font-sans text-white/50 text-lg max-w-md leading-relaxed">
                Ready to turn your vision into a high-performance reality? Reach out directly or use the secure channel.
              </p>
            </div>

            <div className="contact-grid flex flex-col gap-6">
              {contactOptions.map((option) => (
                <a 
                  key={option.label}
                  href={option.href}
                  className="contact-card group flex items-center gap-8 p-8 bg-white/5 border-bold border-white/5 hover:border-white transition-all duration-500 shadow-bold hover:shadow-bold-primary"
                >
                  <div className={`w-16 h-16 bg-black border-bold ${option.color === 'primary' ? 'border-primary text-primary' : option.color === 'secondary' ? 'border-secondary text-secondary' : 'border-white text-white'} flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500`}>
                    <span className="material-symbols-outlined text-3xl">{option.icon}</span>
                  </div>
                  <div>
                    <p className="font-display text-[10px] text-white/40 uppercase tracking-widest mb-1">{option.label}</p>
                    <p className="font-display text-lg text-white group-hover:text-primary transition-colors">{option.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="contact-form-container relative">
             {/* Parallax glow behind the form */}
             <div className="contact-glow absolute inset-0 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
             <div className="relative bg-black border-bold border-white p-12 shadow-bold-primary">
                <h4 className="text-3xl font-display text-white mb-10 uppercase italic">
                   The <span className="text-primary">Secure</span> Channel
                </h4>

                <form onSubmit={handleSubmit} className="space-y-8">
                   <div className="space-y-4">
                      <label htmlFor="name" className="font-display text-[11px] text-white/40 uppercase tracking-[0.3em]">Identity</label>
                      <input 
                        type="text" 
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="YOUR NAME"
                        className="w-full bg-white/5 border-bold border-white/10 p-6 text-white font-display text-sm tracking-widest focus:border-primary focus:bg-white/10 outline-none transition-all placeholder:text-white/10 uppercase"
                      />
                   </div>

                   <div className="space-y-4">
                      <label htmlFor="email" className="font-display text-[11px] text-white/40 uppercase tracking-[0.3em]">Endpoint</label>
                      <input 
                        type="email" 
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="YOUR@EMAIL.COM"
                        className="w-full bg-white/5 border-bold border-white/10 p-6 text-white font-display text-sm tracking-widest focus:border-secondary focus:bg-white/10 outline-none transition-all placeholder:text-white/10 uppercase"
                      />
                   </div>

                   <div className="space-y-4">
                      <label htmlFor="message" className="font-display text-[11px] text-white/40 uppercase tracking-[0.3em]">Protocol Payload</label>
                      <textarea 
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="HOW CAN I HELP?"
                        className="w-full bg-white/5 border-bold border-white/10 p-6 text-white font-display text-sm tracking-widest focus:border-primary focus:bg-white/10 outline-none transition-all placeholder:text-white/10 uppercase resize-none"
                      />
                   </div>

                   <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-black font-display text-sm uppercase tracking-[0.3em] py-8 border-bold border-black shadow-bold hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all disabled:opacity-50"
                   >
                    {isSubmitting ? "TRANSMITTING..." : "OPEN CONNECTION"}
                   </button>
                </form>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
