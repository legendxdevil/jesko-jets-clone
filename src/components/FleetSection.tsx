"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import FleetCard from "./FleetCard";

export default function FleetSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="fleet" className="bg-surface-1 py-32 md:py-48 px-8 md:px-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p className="text-xs tracking-widest3 text-gold uppercase mb-4">Our Fleet</p>
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-white leading-none mb-4">
          Fly the Legacy
        </h2>
        <p className="font-display text-5xl md:text-7xl lg:text-8xl font-light italic text-gold leading-none mb-20">
          Fly in Luxury
        </p>
        <p className="text-white-muted text-sm max-w-xl mb-20">
          Luxury that moves with you. A curated fleet of ultra-long-range aircraft,
          each configured to the highest standards of comfort and performance.
        </p>
      </motion.div>

      <FleetCard />
    </section>
  );
}
