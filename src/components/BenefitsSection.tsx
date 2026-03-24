"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const BENEFITS = [
  {
    icon: "🐾",
    title: "Pets Welcome",
    body: "Seamless arrangements for your companions — documentation, safety, and onboard care managed with the same attention to detail as every other aspect of your flight.",
  },
  {
    icon: "◷",
    title: "24 / 7 Availability",
    body: "Our operations team is on call around the clock. Last-minute arrangements, urgent requests, any time zone — we're always a single call away.",
  },
  {
    icon: "✦",
    title: "Onboard Services",
    body: "Fine dining, curated entertainment, seamless connectivity. Every flight is tailored with a range of personalised services designed to elevate your journey.",
  },
  {
    icon: "⚡",
    title: "Maximum Efficiency",
    body: "Optimised routes, streamlined boarding, smooth ground handling. We make sure your time is always used wisely — faster, without compromise.",
  },
];

const CITIES = [
  "Nice", "Cape Town", "London", "Geneva", "Singapore", "Mexico City",
  "Tokyo", "Shanghai", "Doha", "São Paulo", "Sydney", "Paris", "Miami",
  "Seoul", "Riyadh", "Zurich", "Marrakech", "Tel Aviv", "Milan",
  "Los Angeles", "Cairo", "Toronto", "Dubai", "Abu Dhabi", "Bangkok",
  "New York", "Mykonos", "Berlin", "Melbourne", "Hong Kong", "Lagos",
];

function BenefitCard({ b, index }: { b: typeof BENEFITS[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      className="bg-surface-2 border border-white/8 p-10 flex flex-col gap-6 hover:border-gold/30 transition-colors duration-500"
    >
      <span className="text-3xl">{b.icon}</span>
      <h3 className="text-xs tracking-widest3 text-gold uppercase">{b.title}</h3>
      <p className="text-white-muted text-sm leading-relaxed">{b.body}</p>
    </motion.div>
  );
}

export default function BenefitsSection() {
  return (
    <section id="benefits" className="bg-bg py-32 md:py-48">
      <div className="px-8 md:px-20 mb-20">
        <p className="text-xs tracking-widest3 text-gold uppercase mb-4">Advantages</p>
        <h2 className="font-display text-5xl md:text-6xl font-light text-white leading-tight">
          A Better Way<br />
          <em className="not-italic italic text-gold">to Fly</em>
        </h2>
      </div>

      {/* 2×2 grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 px-8 md:px-20">
        {BENEFITS.map((b, i) => <BenefitCard key={b.title} b={b} index={i} />)}
      </div>

      {/* Stats strip */}
      <div className="mt-20 px-8 md:px-20 flex flex-col md:flex-row gap-8 md:gap-0 border-t border-white/10 pt-12">
        {[
          { val: "174", label: "Countries Supported" },
          { val: "Dubai", label: "Based In" },
          { val: "2013", label: "Established" },
        ].map((s) => (
          <div key={s.label} className="flex-1 md:border-r border-white/10 last:border-0">
            <p className="font-display text-4xl text-white font-light">{s.val}</p>
            <p className="text-xs tracking-widest2 text-white-muted uppercase mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Destination ticker */}
      <div className="mt-24 overflow-hidden" id="global">
        <p className="text-xs tracking-widest3 text-gold uppercase px-8 md:px-20 mb-8">Fly Anywhere</p>
        <div className="flex animate-[ticker_40s_linear_infinite] whitespace-nowrap">
          {[...CITIES, ...CITIES].map((city, i) => (
            <span key={i} className="inline-block px-6 text-2xl font-display font-light text-white-muted hover:text-gold transition-colors cursor-default">
              {city}
              <span className="text-gold mx-6">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
