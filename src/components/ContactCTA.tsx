"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ContactCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-surface-1 py-32 md:py-48 px-8 md:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-12 border-t border-white/10">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="font-display text-5xl md:text-6xl font-light text-white leading-tight">
          Ready to depart?
        </h2>
        <p className="text-white-muted mt-4 max-w-sm text-sm leading-relaxed">
          Contact our team 24/7. We respond within minutes and handle every detail.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="flex flex-col gap-4"
      >
        <a href="tel:+97154325050" className="text-2xl font-display font-light text-gold hover:text-white transition-colors">
          +971 54 432 5050
        </a>
        <a href="mailto:info@jeskojets.com" className="text-lg text-white-muted hover:text-gold transition-colors tracking-wider">
          info@jeskojets.com
        </a>
      </motion.div>
    </section>
  );
}
