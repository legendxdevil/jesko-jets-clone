"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

// ⚠️ Set to actual frame count in /public/sequence-2/
const FRAME_COUNT = 120;
const FOLDER = "sequence-2";

export default function PlaneMorph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, loaded } = useImagePreloader(FOLDER, FRAME_COUNT);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const textOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.7, 1], [0, 1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.1, 0.4], [40, 0]);

  useEffect(() => {
    if (!loaded) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const currentProgress = scrollYProgress.get();
      const index = Math.min(
        Math.floor(currentProgress * (FRAME_COUNT - 1)),
        FRAME_COUNT - 1
      );
      drawFrame(index);
    };

    window.addEventListener("resize", resize);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const drawFrame = (index: number) => {
      const img = images.current[index];
      if (!img || img.naturalWidth === 0) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    drawFrame(0);

    const unsub = scrollYProgress.on("change", (v) => {
      const index = Math.min(Math.floor(v * (FRAME_COUNT - 1)), FRAME_COUNT - 1);
      drawFrame(index);
    });

    return () => {
      unsub();
      window.removeEventListener("resize", resize);
    };
  }, [loaded, scrollYProgress, images]);

  return (
    <div ref={containerRef} className="relative h-[350vh]" id="plane-morph">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-transparent pointer-events-none" />

        {/* Overlay copy */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="absolute left-8 md:left-20 bottom-24 max-w-sm"
        >
          <p className="text-xs tracking-widest3 text-gold uppercase mb-3">Ultra-long-range</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white leading-tight">
            A true<br />
            <em className="not-italic text-gold">time-saving</em><br />
            machine
          </h2>
          <p className="text-white-muted text-sm mt-6 leading-relaxed">
            It brings Tokyo and New York an hour closer, and at 92% of the speed of sound,
            it can circle the globe with just a single stop.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
