"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, Search, Sun, Moon, ChevronDown, ArrowRight } from "lucide-react";
import Link from "next/link";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const categories = [
    { name: "DRESSES", href: "#categories" },
    { name: "OFFICE OUTFITS", href: "#categories" },
    { name: "SUITS", href: "#categories" },
    { name: "DENIM COLLECTION", href: "#categories" },
    { name: "TOPS", href: "#categories" },
    { name: "JUMPSUIT", href: "#categories" },
    { name: "ACCESSORIES", href: "#categories" },
    { name: "RAMADAN COLLECTION", href: "#categories", highlight: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 dark:bg-[#0d0d0d]/80 backdrop-blur-xl border-b border-black/5 dark:border-white/5 py-4 shadow-sm"
            : "bg-transparent border-b border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex flex-col group select-none">
            <span className="font-heading text-lg md:text-xl tracking-[0.25em] font-semibold text-primary dark:text-white uppercase transition-colors duration-300">
              KAROLYN
            </span>
            <span className="font-sans text-[8px] tracking-[0.4em] font-light text-foreground/50 dark:text-white/50 uppercase -mt-0.5 ml-[1px] group-hover:text-primary dark:group-hover:text-white transition-colors duration-300">
              SENSAGE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {/* Collections Dropdown Link */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className="flex items-center gap-1 text-xs tracking-[0.25em] uppercase font-sans font-medium text-foreground/75 hover:text-foreground dark:text-white/75 dark:hover:text-white transition-colors py-2"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Collections
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180 text-primary dark:text-white" : ""}`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[480px] bg-white dark:bg-[#141414] border border-black/5 dark:border-white/5 shadow-2xl p-6 md:p-8 grid grid-cols-12 gap-6 rounded-sm"
                  >
                    {/* List of categories */}
                    <div className="col-span-7 grid grid-cols-1 gap-y-3 border-r border-black/5 dark:border-white/5 pr-6">
                      <p className="text-[10px] tracking-[0.2em] text-foreground/40 dark:text-white/40 font-semibold uppercase mb-1">
                        Categories
                      </p>
                      {categories.map((cat) => (
                        <a
                          key={cat.name}
                          href={cat.href}
                          onClick={() => setDropdownOpen(false)}
                          className={`group flex items-center justify-between text-xs tracking-wider font-sans font-medium hover:text-primary dark:hover:text-white transition-colors ${
                            cat.highlight ? "text-primary dark:text-white font-semibold" : "text-foreground/80 dark:text-white/80"
                          }`}
                        >
                          <span>{cat.name}</span>
                          <ArrowRight
                            size={12}
                            className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary dark:text-white"
                          />
                        </a>
                      ))}
                    </div>

                    {/* Spotlight section */}
                    <div className="col-span-5 flex flex-col justify-between pl-2">
                      <div>
                        <p className="text-[10px] tracking-[0.2em] text-primary dark:text-white font-semibold uppercase mb-2">
                          Spotlight
                        </p>
                        <h4 className="font-heading text-sm font-semibold tracking-wide text-foreground dark:text-white uppercase">
                          Ramadan Collection 2026
                        </h4>
                        <p className="text-[10px] font-sans text-foreground/60 dark:text-white/60 mt-1 leading-relaxed font-light">
                          Premium silks, modest cuts, and elegant silhouettes designed for precious gatherings.
                        </p>
                      </div>
                      <a
                        href="#categories"
                        onClick={() => setDropdownOpen(false)}
                        className="group flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-primary dark:text-white uppercase font-bold mt-4"
                      >
                        Discover
                        <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform duration-300" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="#about"
              className="text-xs tracking-[0.25em] uppercase font-sans font-medium text-foreground/75 hover:text-foreground dark:text-white/75 dark:hover:text-white transition-colors py-2"
            >
              Our Story
            </a>
            <a
              href="#faq"
              className="text-xs tracking-[0.25em] uppercase font-sans font-medium text-foreground/75 hover:text-foreground dark:text-white/75 dark:hover:text-white transition-colors py-2"
            >
              FAQ
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="text-foreground/75 hover:text-foreground dark:text-white/75 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="text-foreground/75 hover:text-foreground dark:text-white/75 dark:hover:text-white transition-colors cursor-pointer">
              <Search size={16} />
            </button>
            <button className="relative text-foreground/75 hover:text-foreground dark:text-white/75 dark:hover:text-white transition-colors cursor-pointer">
              <ShoppingBag size={16} />
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-sans">
                0
              </span>
            </button>
          </div>

          {/* Mobile Actions Header */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="text-foreground dark:text-white transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="relative text-foreground dark:text-white transition-colors">
              <ShoppingBag size={18} />
              <span className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="text-foreground dark:text-white transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 md:hidden"
            />

            {/* Menu Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[360px] bg-white dark:bg-[#0d0d0d] z-50 md:hidden p-8 flex flex-col justify-between border-l border-black/5 dark:border-white/5 overflow-y-auto"
            >
              <div className="flex flex-col gap-8">
                {/* Mobile Drawer Header */}
                <div className="flex items-center justify-between pb-4 border-b border-black/5 dark:border-white/5">
                  <div className="flex flex-col">
                    <span className="font-heading text-base tracking-[0.25em] font-semibold text-primary dark:text-white uppercase">
                      KAROLYN
                    </span>
                    <span className="font-sans text-[7px] tracking-[0.4em] font-light text-foreground/50 dark:text-white/50 uppercase -mt-0.5 ml-[1px]">
                      SENSAGE
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-foreground dark:text-white cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Main Links */}
                <nav className="flex flex-col gap-6">
                  <div>
                    <p className="text-[10px] tracking-[0.2em] text-foreground/40 dark:text-white/40 font-semibold uppercase mb-3">
                      Collections
                    </p>
                    <div className="grid grid-cols-1 gap-y-3 pl-2 border-l border-primary/20">
                      {categories.map((cat) => (
                        <a
                          key={cat.name}
                          href={cat.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`text-xs tracking-wider font-sans font-medium hover:text-primary dark:hover:text-white transition-colors ${
                            cat.highlight ? "text-primary dark:text-white font-bold" : "text-foreground/80 dark:text-white/80"
                          }`}
                        >
                          {cat.name}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col gap-4">
                    <a
                      href="#about"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs tracking-[0.2em] uppercase font-sans font-semibold text-foreground/80 hover:text-foreground dark:text-white/80 dark:hover:text-white transition-colors"
                    >
                      Our Story
                    </a>
                    <a
                      href="#faq"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs tracking-[0.2em] uppercase font-sans font-semibold text-foreground/80 hover:text-foreground dark:text-white/80 dark:hover:text-white transition-colors"
                    >
                      FAQ
                    </a>
                  </div>
                </nav>
              </div>

              {/* Mobile Drawer Footer */}
              <div className="border-t border-black/5 dark:border-white/5 pt-6 mt-8">
                <p className="text-[10px] text-foreground/50 dark:text-white/50 tracking-wider font-light leading-relaxed mb-4">
                  Multi-brand boutique of premium women's clothing. Embodying femininity, elegance, and comfort.
                </p>
                <p className="text-xs font-heading tracking-[0.2em] text-primary dark:text-white font-semibold uppercase">
                  Karolyn Sensage
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
