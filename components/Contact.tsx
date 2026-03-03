"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerContainer, fadeLeft, popIn } from "@/lib/animations";
import { contactService } from "@/services/contactService";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading("Transmitting payload...");

    try {
      await contactService.sendMessage(formData);
      toast.success("Connection established! Message received.", {
        id: toastId,
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error: any) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Transmission failed. Protocol error.",
        { id: toastId },
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const cardsRef = useRef<HTMLDivElement>(null);
  const cardsInView = useInView(cardsRef, { once: true, margin: "-40px" });

  const formRef = useRef<HTMLDivElement>(null);
  const formInView = useInView(formRef, { once: true, margin: "-40px" });

  const contactCards = [
    {
      href: "mailto:amrkhaled11203@gmail.com",
      icon: "mail",
      label: "Email",
      value: "amrkhaled11203@gmail.com",
      accent: "primary" as const,
    },
    {
      href: "https://linkedin.com/in/amrkhaled11203",
      icon: "hub",
      label: "LinkedIn",
      value: "amrkhaled11203",
      accent: "secondary" as const,
    },
    {
      href: "https://github.com/AmrKhaled11203",
      icon: "code",
      label: "GitHub",
      value: "AmrKhaled11203",
      accent: "white" as const,
    },
  ];

  const accentStyles = {
    primary: {
      border: "border-primary/20 hover:border-primary/50 hover:bg-primary/5",
      icon: "bg-primary/10 text-primary",
      text: "group-hover:text-primary",
    },
    secondary: {
      border:
        "border-secondary/20 hover:border-secondary/50 hover:bg-secondary/5",
      icon: "bg-secondary/10 text-secondary",
      text: "group-hover:text-secondary",
    },
    white: {
      border: "border-white/10 hover:border-white/30 hover:bg-white/5",
      icon: "bg-white/5 text-slate-300",
      text: "group-hover:text-white",
    },
  };

  return (
    <section className="py-24 px-4 bg-background-dark/30" id="contact">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          variants={fadeUp}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          className="mb-16 text-center"
        >
          <h2 className="text-sm font-mono text-primary mb-2">
            ssh amr@portfolio --request-connection
          </h2>
          <h3 className="text-4xl font-bold italic tracking-tighter uppercase">
            Establish Connection
          </h3>
          <p className="text-slate-400 text-sm mt-4 max-w-md mx-auto leading-relaxed">
            Have a project in mind or just want to say hello? Drop a message — I
            usually respond within 24 hours.
          </p>
        </motion.div>

        {/* Quick contact cards */}
        <motion.div
          ref={cardsRef}
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate={cardsInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10"
        >
          {contactCards.map((card) => {
            const styles = accentStyles[card.accent];
            return (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-3 p-4 rounded-xl border bg-surface/30 transition-all group ${styles.border}`}
              >
                <motion.div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${styles.icon}`}
                  whileHover={{ rotate: 6, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {card.icon}
                  </span>
                </motion.div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-0.5">
                    {card.label}
                  </p>
                  <p
                    className={`text-xs text-slate-300 transition-colors truncate ${styles.text}`}
                  >
                    {card.value}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Terminal-style form */}
        <motion.div
          ref={formRef}
          initial={{ opacity: 0, y: 40 }}
          animate={formInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Terminal title bar */}
          <div className="terminal-header border border-primary/20 rounded-t-xl px-4 py-3 flex items-center justify-between">
            <div className="flex gap-1.5">
              <motion.div
                className="w-3 h-3 rounded-full bg-red-500/50"
                whileHover={{ scale: 1.3 }}
              />
              <motion.div
                className="w-3 h-3 rounded-full bg-yellow-500/50"
                whileHover={{ scale: 1.3 }}
              />
              <motion.div
                className="w-3 h-3 rounded-full bg-green-500/50"
                whileHover={{ scale: 1.3 }}
              />
            </div>
            <div className="text-xs font-mono text-primary/60">
              messenger.exe
            </div>
            <div className="w-12" />
          </div>

          <div className="bg-surface/50 border-x border-b border-primary/20 rounded-b-xl p-8 backdrop-blur-sm">
            <div className="mb-8 font-mono text-sm">
              <motion.p
                className="text-secondary mb-1"
                initial={{ opacity: 0 }}
                animate={formInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.4 }}
              >
                &gt; Initializing secure tunnel...
              </motion.p>
              <motion.p
                className="text-slate-500"
                initial={{ opacity: 0 }}
                animate={formInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
              >
                &gt; Connection established. Awaiting data packet.
              </motion.p>
            </div>

            <motion.form
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={staggerContainer(0.1, 0.6)}
              initial="hidden"
              animate={formInView ? "visible" : "hidden"}
              onSubmit={handleSubmit}
            >
              {[
                {
                  id: "name",
                  label: "$ sender_name",
                  placeholder: "_",
                  type: "text",
                },
                {
                  id: "email",
                  label: "$ sender_endpoint",
                  placeholder: "email@domain.com",
                  type: "email",
                },
              ].map((field) => (
                <motion.div
                  key={field.id}
                  variants={fadeUp}
                  className="space-y-2"
                >
                  <label
                    className="block text-[10px] font-mono text-primary uppercase tracking-widest"
                    htmlFor={field.id}
                  >
                    {field.label}
                  </label>
                  <motion.input
                    whileFocus={{
                      borderColor: "var(--color-primary)",
                      scale: 1.01,
                    }}
                    className="w-full bg-background-dark/50 border border-primary/20 rounded px-4 py-3 text-white font-mono text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-700"
                    id={field.id}
                    placeholder={field.placeholder}
                    type={field.type}
                    value={formData[field.id as keyof typeof formData]}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </motion.div>
              ))}

              <motion.div variants={fadeUp} className="md:col-span-2 space-y-2">
                <label
                  className="block text-[10px] font-mono text-primary uppercase tracking-widest"
                  htmlFor="message"
                >
                  $ payload_data
                </label>
                <motion.textarea
                  whileFocus={{
                    borderColor: "var(--color-primary)",
                    scale: 1.005,
                  }}
                  className="w-full bg-background-dark/50 border border-primary/20 rounded px-4 py-3 text-white font-mono text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all h-32 resize-none placeholder:text-slate-700"
                  id="message"
                  placeholder="Type your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="md:col-span-2 flex justify-center pt-2"
              >
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative px-12 py-4 bg-primary text-white font-bold rounded overflow-hidden transition-all flex items-center gap-2 uppercase tracking-widest text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span className="material-symbols-outlined text-sm relative z-10">
                    {isSubmitting ? "sync" : "send"}
                  </span>
                  <span className="relative z-10">
                    {isSubmitting ? "Transmitting..." : "Transmit Data"}
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </motion.button>
              </motion.div>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
