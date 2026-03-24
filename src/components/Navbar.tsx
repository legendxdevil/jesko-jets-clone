"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "Advantages", href: "#benefits" },
  { label: "Global", href: "#global" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ["rgba(5,5,5,0)", "rgba(5,5,5,0.82)"]);
  const blur = useTransform(scrollY, [0, 80], ["blur(0px)", "blur(12px)"]);

  return (
    <motion.header
      style={{ backgroundColor: bg, backdropFilter: blur }}
      className="fixed top-0 left-0 w-full z-50 px-8 md:px-16 py-6 flex items-center justify-between border-b border-white/5"
    >
      {/* Logo */}
      <span className="font-display text-xl tracking-widest2 text-white">
        JESKO <span className="text-gold">JETS</span>
      </span>

      {/* Center nav */}
      <nav className="hidden md:flex gap-10">
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-xs tracking-widest3 text-white-muted hover:text-gold transition-colors uppercase"
          >
            {l.label}
          </a>
        ))}
      </nav>

      {/* Contact */}
      <div className="hidden md:flex flex-col items-end gap-0.5">
        <a href="tel:+97154325050" className="text-xs tracking-wider text-white-muted hover:text-gold transition-colors">
          +971 54 432 5050
        </a>
        <a href="mailto:info@jeskojets.com" className="text-xs tracking-wider text-white-muted hover:text-gold transition-colors">
          info@jeskojets.com
        </a>
      </div>
    </motion.header>
  );
}
