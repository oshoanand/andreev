"use client";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  Twitter,
  Facebook,
  Instagram,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

const menuLinks = [
  { title: "Продукты", href: "#products" },
  { title: "Контакт", href: "#contact" },
  { title: "О Нас", href: "#story" },
];

const sidebarVariants: Variants = {
  closed: {
    x: "100%",
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
  },
  open: {
    x: "0%",
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1],
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const linkVariants: Variants = {
  closed: { x: 50, opacity: 0 },
  open: { x: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-serif font-bold text-stone-800 tracking-tight cursor-pointer">
            Andreev <span className="text-red-600">&</span> Farm
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8 text-stone-600 font-medium">
            <Link
              href="#products"
              className="hover:text-red-600 transition-colors"
            >
              Коллекция
            </Link>
            <Link
              href="#story"
              className="hover:text-red-600 transition-colors"
            >
              История
            </Link>
            <Link
              href="#why-us"
              className="hover:text-red-600 transition-colors"
            >
              Почему Мы
            </Link>
            <Link
              href="#contact"
              className="hover:text-red-600 transition-colors"
            >
              Контакты
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-stone-800"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE DRAWER MENU OVERLAY - MOVED OUTSIDE NAV TO FIX Z-INDEX/TRANSFORM BUG */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            />

            {/* Sidebar Drawer */}
            <motion.div
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 h-full w-[85vw] max-w-[400px] bg-[#F9F5F1] z-[70] shadow-2xl flex flex-col p-8 border-l border-white/50"
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center mb-16 border-b border-black/50 pb-6">
                <span className="text-2xl font-serif font-bold text-stone-800">
                  Меню
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 bg-white rounded-full shadow-sm hover:bg-red-600 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-6">
                {menuLinks.map((link, i) => (
                  <motion.a
                    key={i}
                    href={link.href}
                    variants={linkVariants}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-serif text-stone-800 hover:text-red-600 hover:pl-2 transition-all flex items-center gap-4 group"
                  >
                    {link.title}
                    <ArrowRight
                      size={20}
                      className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-red-600"
                    />
                  </motion.a>
                ))}
              </div>

              {/* Drawer Footer */}
              <motion.div
                variants={linkVariants}
                className="mt-auto pt-8 border-t border-black/50"
              >
                <div className="flex gap-4 justify-center text-stone-600">
                  <Instagram
                    size={20}
                    className="hover:text-red-600 cursor-pointer transition-colors"
                  />
                  <Facebook
                    size={20}
                    className="hover:text-red-600 cursor-pointer transition-colors"
                  />
                  <Twitter
                    size={20}
                    className="hover:text-red-600 cursor-pointer transition-colors"
                  />
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
