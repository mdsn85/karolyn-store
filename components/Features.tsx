"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Award, Sparkles } from "lucide-react";

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 85, damping: 22 },
    },
  };

  const featuresList = [
    {
      icon: <ShieldCheck size={20} className="text-primary dark:text-white" />,
      title: "PREMIUM QUALITY",
      description:
        "The feel of silk, the precision of structure. We source the finest organic silks, pure wool, and robust cottons to construct garments that stand the test of time.",
    },
    {
      icon: <Award size={20} className="text-primary dark:text-white" />,
      title: "EXCLUSIVE COLLECTIONS",
      description:
        "Limited, curated releases created for the style connoisseur. Elevate your presence with small-batch production lines designed to preserve individuality.",
    },
    {
      icon: <Sparkles size={20} className="text-primary dark:text-white" />,
      title: "SELF-EXPRESSION",
      description:
        "We believe clothing is not merely attire, but an active, tactile canvas. An architecture of grace, feminine strength, and daily self-celebration.",
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#FAFFAFA] dark:bg-[#0a0a0a] border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="max-w-xl mb-16 space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-primary dark:bg-white/40" />
            <span className="font-sans text-[10px] tracking-[0.4em] text-primary dark:text-white uppercase font-bold">
              Our Values
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-semibold tracking-tight text-foreground dark:text-white uppercase">
            The Sensage Essence
          </h2>
        </div>

        {/* Features Column Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {featuresList.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col justify-between p-8 border border-black/5 dark:border-white/5 hover:border-primary/25 dark:hover:border-white/25 transition-colors duration-500 bg-white dark:bg-[#0d0d0d] rounded-sm"
            >
              {/* Top Accent line (slides in on hover) */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary dark:bg-white w-0 group-hover:w-full transition-all duration-500 ease-out" />

              <div className="space-y-6">
                {/* Icon wrapper */}
                <div className="p-3 bg-primary/[0.03] dark:bg-white/[0.03] w-fit rounded-sm group-hover:bg-primary/[0.06] dark:group-hover:bg-white/[0.06] transition-colors duration-500">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="font-heading text-sm font-bold tracking-[0.15em] text-foreground dark:text-white uppercase">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs sm:text-sm text-foreground/70 dark:text-white/75 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              {/* Decorative detail accent */}
              <div className="mt-8 text-[9px] tracking-[0.2em] font-sans font-bold text-primary dark:text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 uppercase flex items-center gap-1 select-none">
                <span>Refined detail</span>
                <span className="text-[12px] -mt-0.5">•</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
