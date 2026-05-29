"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap, Phone, Sparkles } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Trang Chủ", href: "#" },
    { name: "Về Cô Trà", href: "#about" },
    { name: "Chương Trình Học", href: "#courses" },
    { name: "Tài Nguyên & Mẹo Học", href: "#resources" },
    { name: "Liên Hệ", href: "#contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-100/80 bg-white/75 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-400 font-bold text-slate-900 shadow-md shadow-yellow-400/20 group-hover:scale-105 transition-transform duration-300">
              <GraduationCap className="h-6 w-6 text-slate-900" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Toán Cô Trà
              </span>
              <span className="text-[10px] font-semibold tracking-wider uppercase text-yellow-600 -mt-1">
                Khai Phá Tư Duy
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-4 hover:decoration-yellow-400 hover:decoration-2 transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:0900000000"
              className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100">
                <Phone className="h-4 w-4 text-slate-600" />
              </div>
              <span className="hidden lg:inline">Hotline:</span> 09xx xxx xxx
            </a>
            <motion.a
              whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(234, 179, 8, 0.3)" }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-2.5 text-sm font-bold text-slate-900 shadow-md shadow-yellow-400/10 hover:bg-yellow-500 transition-colors duration-200"
            >
              <Sparkles className="h-4 w-4" />
              Đăng Ký Học Thử
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0.1, duration: 0.4 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-white p-6 shadow-2xl flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-400 font-bold text-slate-900">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-slate-900">Toán Cô Trà</span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 focus:outline-none"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-8 space-y-4">
                  {menuItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-lg px-4 py-3 text-base font-semibold text-slate-700 hover:bg-yellow-50/50 hover:text-slate-900 transition-colors"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t border-slate-100 pt-6">
                <a
                  href="tel:0900000000"
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <Phone className="h-5 w-5 text-slate-500" />
                  Hotline: 09xx xxx xxx
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 py-3.5 text-center text-base font-bold text-slate-900 shadow-lg shadow-yellow-400/20 hover:bg-yellow-500 transition-colors"
                >
                  <Sparkles className="h-5 w-5" />
                  Đăng Ký Học Thử Miễn Phí
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
