"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface Category {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  gridClass: string;
}

export default function Categories() {
  const categories: Category[] = [
    {
      id: "dresses",
      name: "DRESSES",
      subtitle: "Fluid Silhouettes",
      image: "/cat_dresses.png",
      gridClass: "md:col-span-2 md:row-span-2 aspect-[4/5] md:aspect-auto",
    },
    {
      id: "suits",
      name: "SUITS",
      subtitle: "Tailored Perfection",
      image: "/cat_suits.png",
      gridClass: "md:col-span-1 md:row-span-1 aspect-[4/5]",
    },
    {
      id: "office",
      name: "OFFICE OUTFITS",
      subtitle: "Sophisticated Power",
      image: "/cat_office.png",
      gridClass: "md:col-span-1 md:row-span-1 aspect-[4/5]",
    },
    {
      id: "ramadan",
      name: "RAMADAN COLLECTION",
      subtitle: "Elegant Modesty",
      image: "/cat_ramadan.png",
      gridClass: "md:col-span-2 md:row-span-1 aspect-[16/9] md:aspect-auto",
    },
    {
      id: "denim",
      name: "DENIM COLLECTION",
      subtitle: "Casual Luxury",
      image: "/cat_denim.png",
      gridClass: "md:col-span-1 md:row-span-1 aspect-[4/5]",
    },
    {
      id: "tops",
      name: "TOPS",
      subtitle: "Essential Layers",
      image: "/cat_tops.png",
      gridClass: "md:col-span-1 md:row-span-1 aspect-[4/5]",
    },
    {
      id: "jumpsuit",
      name: "JUMPSUIT",
      subtitle: "Bold & Feminine",
      image: "/cat_jumpsuit.png",
      gridClass: "md:col-span-1 md:row-span-1 aspect-[4/5]",
    },
    {
      id: "accessories",
      name: "ACCESSORIES",
      subtitle: "Impeccable Details",
      image: "/cat_accessories.png",
      gridClass: "md:col-span-1 md:row-span-1 aspect-[4/5]",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 22 },
    },
  };

  return (
    <section id="categories" className="py-24 bg-white dark:bg-[#0d0d0d] border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-primary dark:bg-white/40" />
              <span className="font-sans text-[10px] tracking-[0.4em] text-primary dark:text-white uppercase font-bold">
                Curated Collections
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-semibold tracking-tight text-foreground dark:text-white">
              Shop by Category
            </h2>
          </div>
          <p className="font-sans text-sm text-foreground/60 dark:text-white/60 font-light max-w-sm leading-relaxed">
            Discover our exclusive lines of premium clothing. Blending refined silhouettes with local craftsmanship designed for the modern woman.
          </p>
        </div>

        {/* Categories Asymmetric Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              className={`group relative overflow-hidden bg-zinc-50 dark:bg-[#141414] border border-black/5 dark:border-white/5 cursor-pointer flex flex-col justify-end p-6 rounded-sm ${category.gridClass}`}
            >
              {/* Image Container with Custom Zoom Speed */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-w-7xl) 100vw, 400px"
                  className="object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:brightness-95"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/5 dark:from-black/85 dark:via-black/35 dark:to-transparent" />
              </div>

              {/* Card Content */}
              <div className="relative z-10 w-full flex flex-col justify-between h-full min-h-[160px] md:min-h-0">
                {/* Top Hover Arrow */}
                <div className="self-end bg-white/10 backdrop-blur-md border border-white/10 p-2 text-white translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 rounded-sm">
                  <ArrowUpRight size={14} />
                </div>

                {/* Bottom Details */}
                <div className="mt-auto">
                  <p className="font-sans text-[9px] tracking-[0.2em] text-white/75 uppercase mb-1 font-semibold">
                    {category.subtitle}
                  </p>
                  <h3 className="font-heading text-lg md:text-xl tracking-[0.05em] text-white font-semibold uppercase">
                    {category.name}
                  </h3>
                  <div className="h-[1px] w-0 bg-white/40 group-hover:w-full transition-all duration-700 mt-2" />
                </div>
              </div>

              {/* Inner Luxury Card Border */}
              <div className="absolute inset-4 border border-white/0 group-hover:border-white/10 transition-all duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
