"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const SPECS = [
  { label: "Max Range", value: "11,263 km" },
  { label: "Speed", value: "480 knots" },
  { label: "Passengers", value: "Up to 12 seats" },
  { label: "Endurance", value: "14 hrs" },
  { label: "Baggage", value: "5.52 m³" },
  { label: "Cruise Altitude", value: "15,544 m" },
];

export default function FleetCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="bg-surface-1 border border-white/8 rounded-sm overflow-hidden"
    >
      {/* Header */}
      <div className="px-10 py-8 border-b border-white/8 flex items-end justify-between">
        <div>
          <p className="text-xs tracking-widest3 text-gold uppercase">Gulfstream</p>
          <h3 className="font-display text-5xl font-light text-white mt-1">650ER</h3>
        </div>
        <p className="text-xs text-white-muted max-w-xs text-right leading-relaxed hidden md:block">
          Ultra-long-range aircraft. Powered by Rolls-Royce BR725 engines. 92% the speed of sound.
        </p>
      </div>

      {/* Specs grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/5">
        {SPECS.map((s) => (
          <div key={s.label} className="bg-surface-1 px-8 py-6">
            <p className="text-[10px] tracking-widest2 text-white-muted uppercase mb-1">{s.label}</p>
            <p className="text-white text-lg font-light">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Blueprint image placeholder — swap src when asset available */}
      <div className="relative w-full h-48 md:h-64 bg-[#0a0e1a] flex items-center justify-center">
        {/* 
          <Image src="/jet-blueprint.avif" fill className="object-contain opacity-70" alt="Blueprint" />
          Add once asset is in /public
        */}
        <p className="text-xs tracking-widest3 text-gold/40 uppercase">Interior Blueprint</p>
      </div>
    </motion.div>
  );
}
