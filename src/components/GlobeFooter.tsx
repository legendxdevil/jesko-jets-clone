"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function GlobeFooter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Globe video background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/globe-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent z-10 pointer-events-none" />

      {/* Content */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 text-center px-8"
      >
        <p className="text-xs tracking-widest3 text-gold uppercase mb-6">174 Countries · Dubai Based</p>
        <h2 className="font-display text-6xl md:text-8xl lg:text-[9rem] font-light text-white leading-none">
          Fly Anywhere
        </h2>
        <p className="text-white-muted mt-8 text-sm max-w-md mx-auto leading-relaxed">
          Our global network connects you to every corner of the world.
          Wherever life takes you, Jesko Jets is ready.
        </p>
        <a
          href="mailto:info@jeskojets.com"
          className="inline-block mt-12 px-10 py-4 border border-gold text-gold text-xs tracking-widest3 uppercase hover:bg-gold hover:text-bg transition-all duration-300"
        >
          Request a Flight
        </a>
      </motion.div>
    </section>
  );
}
