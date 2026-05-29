"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Star, 
  Sparkles, 
  Award, 
  Users, 
  LineChart as ChartIcon, 
  CheckCircle2,
  BookOpen
} from "lucide-react";

export default function Hero() {
  // Animation variants for staggered entries
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        bounce: 0.25,
        duration: 0.6,
      },
    },
  };

  // Math symbols config for floating elements
  const mathSymbols = [
    { text: "π", size: "text-3xl", color: "text-amber-500/35", top: "12%", left: "15%", delay: 0, duration: 4.5 },
    { text: "√x", size: "text-xl font-semibold", color: "text-yellow-600/30", top: "72%", left: "10%", delay: 0.5, duration: 5 },
    { text: "∑", size: "text-4xl", color: "text-yellow-500/25", top: "18%", left: "80%", delay: 1, duration: 5.5 },
    { text: "∫", size: "text-4xl", color: "text-amber-600/30", top: "82%", left: "75%", delay: 1.5, duration: 4.8 },
    { text: "∞", size: "text-3xl", color: "text-yellow-500/35", top: "45%", left: "85%", delay: 0.8, duration: 5.2 },
    { text: "f(x)", size: "text-lg font-bold", color: "text-amber-500/30", top: "50%", left: "5%", delay: 1.2, duration: 4.2 },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-yellow-50/20 via-white to-white py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28">
      {/* Background Math Symbols - Animated and responsive */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        {mathSymbols.map((sym, idx) => (
          <motion.div
            key={idx}
            className={`absolute hidden sm:block ${sym.size} ${sym.color}`}
            style={{ top: sym.top, left: sym.left }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration: sym.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: sym.delay,
            }}
          >
            {sym.text}
          </motion.div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT SIDE: Heading & Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Tag Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400/10 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-yellow-700 border border-yellow-400/20 shadow-sm"
            >
              <Sparkles className="h-4 w-4 text-yellow-600 animate-pulse" />
              <span>Phương pháp học tư duy đột phá mới</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={itemVariants}
              className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]"
            >
              Khơi Dậy <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">Đam Mê Toán</span> & Tư Duy Logic Cho Con
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed font-light"
            >
              Đồng hành cùng <strong className="font-semibold text-slate-800">Toán Cô Trà</strong> từ Lớp 1 - Lớp 9. Lộ trình cá nhân hóa giúp con nắm vững bản chất, xóa tan nỗi sợ Toán, tự tin bứt phá điểm số và đỗ trường chuyên.
            </motion.p>

            {/* Core Features bullets */}
            <motion.div
              variants={itemVariants}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-md text-left"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-slate-700">Lộ trình thiết kế chuyên biệt</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-slate-700">Học thử MIỄN PHÍ chất lượng</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-slate-700">Lớp học tương tác sinh động</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-slate-700">Theo sát tiến độ & báo cáo phụ huynh</span>
              </div>
            </motion.div>

            {/* Call to Actions (CTAs) */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <motion.a
                whileHover={{ scale: 1.03, boxShadow: "0 15px 25px -5px rgba(234, 179, 8, 0.4)" }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-yellow-400 px-8 py-4 text-base font-bold text-slate-900 shadow-lg shadow-yellow-400/20 hover:bg-yellow-500 transition-colors"
              >
                Đăng Ký Học Thử Miễn Phí
                <ArrowRight className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03, backgroundColor: "rgba(241, 245, 249, 0.5)" }}
                whileTap={{ scale: 0.97 }}
                href="#courses"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-8 py-4 text-base font-bold text-slate-700 hover:text-slate-900 hover:border-slate-300 transition-all"
              >
                Xem Chương Trình Học
              </motion.a>
            </motion.div>

            {/* Social Proof (Trust factors) */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row items-center gap-4 border-t border-slate-100 pt-8 w-full"
            >
              <div className="flex -space-x-2.5">
                {[1, 2, 3, 4].map((num) => (
                  <div
                    key={num}
                    className="inline-block h-9 w-9 rounded-full ring-2 ring-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 border border-slate-300 shadow-sm"
                  >
                    H{num}
                  </div>
                ))}
                <div className="inline-block h-9 w-9 rounded-full ring-2 ring-white bg-yellow-400 flex items-center justify-center text-[10px] font-extrabold text-slate-900 shadow-sm">
                  500+
                </div>
              </div>
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-0.5 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                  <span className="ml-1 text-sm font-bold text-slate-900">4.9/5</span>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Được tin tưởng bởi hàng trăm học sinh tại Hà Nội
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE: Interactive 3D/Glassmorphic Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 relative w-full flex justify-center items-center py-6"
          >
            {/* Soft background golden glow */}
            <div className="absolute -inset-4 rounded-3xl bg-yellow-200/30 blur-3xl opacity-60 z-0"></div>

            {/* Main Interactive Visual Frame */}
            <div className="relative w-full max-w-md bg-white border border-slate-100 rounded-3xl shadow-xl p-6 md:p-8 z-10 overflow-hidden">
              
              {/* Card Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-slate-900 shadow-sm">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Góc Học Viên</h3>
                    <p className="text-[11px] text-slate-500 font-medium">Báo cáo bứt phá kết quả</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-600 border border-emerald-100 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  Đang hoạt động
                </span>
              </div>

              {/* Central growth graph (animated SVG) */}
              <div className="mt-6 bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <ChartIcon className="h-4 w-4 text-yellow-600" />
                    Biểu đồ tiến bộ học tập
                  </span>
                  <span className="text-xs font-extrabold text-yellow-600 bg-yellow-100/50 px-2 py-0.5 rounded-md">
                    +45% Điểm số
                  </span>
                </div>

                {/* SVG Animated Chart Line */}
                <div className="relative h-32 w-full mt-4 flex items-end">
                  <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                    {/* Grid Lines */}
                    <line x1="0" y1="20" x2="300" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="0" y1="50" x2="300" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                    <line x1="0" y1="80" x2="300" y2="80" stroke="#f1f5f9" strokeWidth="1" />

                    {/* Gradient under the line */}
                    <defs>
                      <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#facc15" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 10 80 Q 80 70 120 45 T 220 25 L 290 10 L 290 100 L 10 100 Z"
                      fill="url(#chart-grad)"
                    />

                    {/* Main Chart Line (animated with Framer Motion pathLength) */}
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      d="M 10 80 Q 80 70 120 45 T 220 25 L 290 10"
                      fill="none"
                      stroke="#eab308"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />

                    {/* Value Dots */}
                    <circle cx="10" cy="80" r="4.5" fill="#ffffff" stroke="#eab308" strokeWidth="2.5" />
                    <circle cx="120" cy="45" r="4.5" fill="#ffffff" stroke="#eab308" strokeWidth="2.5" />
                    <circle cx="290" cy="10" r="5.5" fill="#eab308" />
                  </svg>

                  {/* Absolute placed labels to prevent clipping */}
                  <span className="absolute left-1 bottom-1 text-[10px] font-bold text-slate-500">Đầu kỳ: 6.0</span>
                  <span className="absolute left-[38%] bottom-14 text-[10px] font-bold text-slate-500">Giữa kỳ: 8.5</span>
                  <span className="absolute right-1 top-0.5 text-[10px] font-extrabold text-yellow-600 bg-yellow-100/30 px-1.5 py-0.5 rounded border border-yellow-250">
                    Cuối kỳ: 9.8 🎯
                  </span>
                </div>
              </div>

              {/* Floating Stat Card 1 - Animation trigger */}
              <motion.div
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
                className="absolute top-28 -left-8 md:-left-12 bg-white rounded-2xl shadow-lg border border-slate-100 p-3.5 flex items-center gap-3 max-w-[200px]"
                whileHover={{ y: -5 }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Học sinh giỏi</h4>
                  <p className="text-sm font-extrabold text-slate-800">95% Đạt Khá/Giỏi</p>
                </div>
              </motion.div>

              {/* Floating Stat Card 2 */}
              <motion.div
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute bottom-16 -right-6 md:-right-10 bg-slate-900 text-white rounded-2xl shadow-xl p-3.5 flex items-center gap-3 max-w-[190px]"
                whileHover={{ y: -5 }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-slate-900">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Học viên tin chọn</h4>
                  <p className="text-xs font-extrabold text-white">500+ Phụ Huynh</p>
                </div>
              </motion.div>

              {/* Bottom Feature Pill Grid */}
              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 gap-3">
                <div className="bg-yellow-50/50 rounded-xl p-3 text-center border border-yellow-100/50">
                  <h4 className="text-xs font-bold text-slate-800">Khối Tiểu Học</h4>
                  <p className="text-[10px] font-medium text-yellow-700 mt-1">Lớp 1 - Lớp 5 (Trực quan)</p>
                </div>
                <div className="bg-amber-50/40 rounded-xl p-3 text-center border border-amber-100/40">
                  <h4 className="text-xs font-bold text-slate-800">Khối THCS</h4>
                  <p className="text-[10px] font-medium text-amber-700 mt-1">Lớp 6 - Lớp 9 (Chuyên sâu)</p>
                </div>
              </div>
              
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
