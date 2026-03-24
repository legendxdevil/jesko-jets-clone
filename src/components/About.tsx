"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

const PILLARS = [
  {
    title: "Direct Access to Private Travel",
    body: "Fly beyond boundaries with Jesko Jets. Global operations ensure seamless, personalized travel experiences — from the first call to landing.",
  },
  {
    title: "Your Freedom to Enjoy Life",
    body: "We value your time above all. Jesko Jets gives you the freedom to live, work, and relax wherever life takes you — without compromise.",
  },
  {
    title: "Precision and Excellence",
    body: "Each detail — from route planning to in-flight service — reflects our dedication to perfection. Our crew and fleet meet the highest global standards.",
  },
  {
    title: "Global Reach, Personal Touch",
    body: "With access to destinations in over 150 countries, Jesko Jets brings the world closer. Our experts manage every aspect of your flight.",
  },
];

function AnimatedBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-bg py-32 md:py-48 px-8 md:px-20">
      {/* Stats */}
      <AnimatedBlock>
        <div className="flex flex-col md:flex-row gap-12 md:gap-0 mb-24 md:mb-32 border-y border-white/10 py-12">
          {[
            { value: "5,000+", label: "Missions Completed" },
            { value: "150+", label: "Countries Served" },
            { value: "2013", label: "Established" },
            { value: "24 / 7", label: "Operations" },
          ].map((s) => (
            <div key={s.label} className="flex-1 md:border-r border-white/10 last:border-0 pr-8">
              <p className="font-display text-5xl md:text-6xl text-white font-light">{s.value}</p>
              <p className="text-xs tracking-widest2 text-white-muted uppercase mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </AnimatedBlock>

      {/* Main copy */}
      <AnimatedBlock delay={0.1}>
        <p className="font-display text-3xl md:text-5xl lg:text-6xl font-light leading-tight max-w-4xl text-white mb-20">
          Jesko Jets<sup className="text-gold text-base align-super">®</sup> is a private aviation operator with over 5,000 missions completed across 150+ countries.
        </p>
      </AnimatedBlock>

      {/* Pillars grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-14 mt-8">
        {PILLARS.map((p, i) => (
          <AnimatedBlock key={p.title} delay={0.1 * i}>
            <div className="border-t border-white/10 pt-8">
              <h3 className="text-xs tracking-widest3 text-gold uppercase mb-4">{p.title}</h3>
              <p className="text-white-muted text-sm md:text-base leading-relaxed">{p.body}</p>
            </div>
          </AnimatedBlock>
        ))}
      </div>
    </section>
  );
}
