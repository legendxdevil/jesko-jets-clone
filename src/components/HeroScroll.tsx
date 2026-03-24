"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

// ⚠️ Set FRAME_COUNT to the actual number of JPEGs in /public/sequence-1/
const FRAME_COUNT = 120;
const FOLDER = "sequence-1";

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, loaded } = useImagePreloader(FOLDER, FRAME_COUNT);

  // Track scroll within this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Headline fade/translate
  const headlineY = useTransform(scrollYProgress, [0, 0.3], [0, -60]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  // Draw frame to canvas on scroll
  useEffect(() => {
    if (!loaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-draw current frame when resizing
      const currentProgress = scrollYProgress.get();
      const index = Math.min(
        Math.floor(currentProgress * (FRAME_COUNT - 1)),
        FRAME_COUNT - 1
      );
      drawFrame(index);
    };

    window.addEventListener("resize", resize);
    // Set initial size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const drawFrame = (index: number) => {
      const img = images.current[index];
      if (!img || img.naturalWidth === 0) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    drawFrame(0);

    const unsubscribe = scrollYProgress.on("change", (v) => {
      const index = Math.min(
        Math.floor(v * (FRAME_COUNT - 1)),
        FRAME_COUNT - 1
      );
      drawFrame(index);
    });

    return () => {
      unsubscribe();
      window.removeEventListener("resize", resize);
    };
  }, [loaded, scrollYProgress, images]);

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      {/* Sticky canvas viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-bg/80 pointer-events-none" />

        {/* Hero copy */}
        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="absolute inset-0 flex flex-col items-start justify-end px-8 md:px-20 pb-24 md:pb-32"
        >
          <p className="text-xs tracking-widest3 text-gold uppercase mb-6">
            Est. 2013 · Dubai, UAE
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-[7rem] leading-none font-light text-white mb-4">
            We are<br />
            <em className="not-italic text-gold">movement</em>
          </h1>
          <p className="max-w-md text-sm md:text-base text-white-muted leading-relaxed mt-6">
            Every flight designed around your comfort, time, and ambitions —
            so you can focus on what truly matters.
          </p>

          {/* Scroll cue */}
          <div className="mt-12 flex items-center gap-3">
            <div className="w-px h-12 bg-gold/40" />
            <span className="text-xs tracking-widest3 text-white-muted uppercase">Scroll to explore</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
