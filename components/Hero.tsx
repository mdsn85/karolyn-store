"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 90, damping: 22 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.04 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="about"
      className="relative min-h-screen pt-32 pb-16 flex items-center overflow-hidden bg-luxury-gradient"
    >
      {/* Background Subtle Highlight */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/[0.015] dark:bg-white/[0.005] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center space-y-8 md:space-y-10"
        >
          {/* Subtitle / Brand Tag */}
          <motion.div variants={itemVariants} className="flex items-center gap-4">
            <span className="h-[1px] w-12 bg-primary dark:bg-white/40" />
            <span className="font-sans text-[10px] tracking-[0.4em] text-primary dark:text-white uppercase font-bold">
              EST. 2026 / PREMIUM BOUTIQUE
            </span>
          </motion.div>

          {/* Editorial Headline */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading tracking-tight leading-[1.08] text-foreground dark:text-white">
              Connoisseurs <br />
              <span className="italic font-light text-primary dark:text-white/80">of True</span> Elegance
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base text-foreground/75 dark:text-white/75 font-sans font-normal leading-relaxed max-w-xl"
          >
            We have curated a sanctuary for true style connoisseurs. Embodying femininity, 
            elegance, and unmatched comfort, KAROLYN SENSAGE unites select fabrics, precise 
            tailoring, and editorial silhouettes that empower your unique expression.
          </motion.p>

          {/* Philosophy Badges */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 border-t border-b border-black/5 dark:border-white/5 py-6 max-w-xl"
          >
            <div>
              <p className="font-heading text-xs font-bold text-primary dark:text-white tracking-widest uppercase">
                FEMININITY
              </p>
              <p className="text-[10px] font-sans text-foreground/50 dark:text-white/50 mt-1 uppercase tracking-wider">
                Refined Contours
              </p>
            </div>
            <div className="border-l border-black/5 dark:border-white/5 pl-6">
              <p className="font-heading text-xs font-bold text-primary dark:text-white tracking-widest uppercase">
                ELEGANCE
              </p>
              <p className="text-[10px] font-sans text-foreground/50 dark:text-white/50 mt-1 uppercase tracking-wider">
                Impeccable Lines
              </p>
            </div>
            <div className="border-l border-black/5 dark:border-white/5 pl-6">
              <p className="font-heading text-xs font-bold text-primary dark:text-white tracking-widest uppercase">
                COMFORT
              </p>
              <p className="text-[10px] font-sans text-foreground/50 dark:text-white/50 mt-1 uppercase tracking-wider">
                Premium Silks
              </p>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <a
              href="#categories"
              className="group relative flex items-center justify-center gap-3 bg-primary text-white hover:bg-primary/95 dark:bg-white dark:text-black dark:hover:bg-white/90 px-8 py-4 font-sans text-xs tracking-[0.2em] uppercase font-bold transition-all duration-300 shadow-md cursor-pointer overflow-hidden rounded-sm"
            >
              <span className="relative z-10">Explore Collections</span>
              <ArrowRight size={14} className="relative z-10 group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>

            <a
              href="#about"
              className="group flex items-center justify-center gap-2 px-8 py-4 font-sans text-xs tracking-[0.2em] uppercase font-bold border border-black/10 hover:border-black dark:border-white/10 dark:hover:border-white text-foreground dark:text-white transition-all duration-300 cursor-pointer rounded-sm"
            >
              Our Philosophy
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: High-Fashion Image */}
        <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end mt-8 lg:mt-0">
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative w-full max-w-[420px] aspect-[4/5] overflow-hidden rounded-sm shadow-2xl border border-black/[0.03] dark:border-white/[0.03] bg-muted"
          >
            <Image
              src="/hero_fashion.png"
              alt="KAROLYN SENSAGE Campaign"
              fill
              priority
              sizes="(max-w-7xl) 100vw, 420px"
              className="object-cover transition-transform duration-[2.5s] hover:scale-[1.03]"
            />
            {/* Minimal editorial frame overlay */}
            <div className="absolute inset-5 border border-white/20 pointer-events-none" />
          </motion.div>

          {/* Floating Editorial Quote Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.75, duration: 0.8 }}
            className="absolute -bottom-6 -left-6 md:-left-8 bg-white dark:bg-[#141414] border border-black/5 dark:border-white/5 p-6 shadow-xl max-w-[240px] hidden sm:block rounded-sm"
          >
            <p className="font-heading text-[10px] tracking-widest text-primary dark:text-white uppercase font-bold">
              K. SENSAGE BOUTIQUE
            </p>
            <p className="text-[10px] font-sans text-foreground/70 dark:text-white/70 mt-2 leading-relaxed font-light">
              "We believe clothing is not simply attire, but an active landscape of self-expression."
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
