"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { 
  GraduationCap, 
  BookOpen, 
  MapPin, 
  Mail, 
  Phone, 
  Send,
  CheckCircle,
  X,
  Sparkles
} from "lucide-react";

export default function Home() {
  // Form submission state
  const [formData, setFormData] = useState({
    parentName: "",
    phoneNumber: "",
    studentGrade: "Lớp 1",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.parentName && formData.phoneNumber) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/30 selection:bg-yellow-150 selection:text-slate-900 overflow-x-hidden">
      {/* Navigation Header */}
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Course Blocks Section (Primary / Secondary) */}
        <section id="courses" className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold text-yellow-600 uppercase tracking-widest bg-yellow-100/50 px-3.5 py-1.5 rounded-full">
                Chương Trình Đào Tạo
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Lộ Trình Học Chuyên Biệt Cho Con Vững Vàng Điểm Số
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-500 font-light">
                Phương pháp giảng dạy trực quan, lấy học sinh làm trung tâm, giúp kích hoạt tư duy toán học tự nhiên của trẻ từ Tiểu học đến THCS.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {/* Primary School (Grade 1-5) Card */}
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(234, 179, 8, 0.15)" }}
                className="relative rounded-3xl border border-slate-100 bg-white p-8 shadow-sm flex flex-col justify-between overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-100/20 rounded-full blur-2xl group-hover:bg-yellow-250/30 transition-all duration-500"></div>
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700 font-bold mb-6">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Khối Tiểu Học (Lớp 1 - 5)
                  </h3>
                  <p className="mt-3 text-sm text-yellow-600 font-bold">
                    Tiêu chuẩn: "Toán Học Trực Quan & Vui Vẻ"
                  </p>
                  <p className="mt-4 text-slate-500 text-sm leading-relaxed font-light">
                    Kích thích tư duy logic sớm thông qua các hình ảnh trực quan, mô hình học toán tương tác và các trò chơi trí tuệ. Giúp con hình thành niềm say mê tự nhiên với những con số ngay từ những năm học đầu tiên.
                  </p>

                  <ul className="mt-6 space-y-3">
                    {[
                      "Xây dựng nền tảng tính toán nhạy bén",
                      "Toán tư duy trực quan (phương pháp Singapore)",
                      "Rèn luyện thói quen tự học & tập trung",
                      "Đặc biệt: Ôn thi chọn cấp chất lượng cao"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-yellow-400"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-50">
                  <a
                    href="#contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-yellow-400 py-3.5 text-center text-sm font-bold text-slate-900 hover:bg-yellow-500 transition-colors shadow-sm"
                  >
                    Đăng Ký Khối Tiểu Học
                  </a>
                </div>
              </motion.div>

              {/* Secondary School (Grade 6-9) Card */}
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(234, 179, 8, 0.15)" }}
                className="relative rounded-3xl border border-slate-100 bg-white p-8 shadow-sm flex flex-col justify-between overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100/20 rounded-full blur-2xl group-hover:bg-amber-250/30 transition-all duration-500"></div>
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 font-bold mb-6">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Khối THCS (Lớp 6 - 9)
                  </h3>
                  <p className="mt-3 text-sm text-amber-600 font-bold">
                    Tiêu chuẩn: "Lập Luận Chặt Chẽ & Đột Phá Điểm Số"
                  </p>
                  <p className="mt-4 text-slate-500 text-sm leading-relaxed font-light">
                    Hệ thống hóa toàn bộ công thức và sơ đồ giải toán giúp con hiểu sâu bản chất, không học vẹt. Tập trung cao độ phát triển tư duy phản biện, kỹ năng lập luận sắc bén và giải quyết trọn vẹn các dạng bài toán nâng cao.
                  </p>

                  <ul className="mt-6 space-y-3">
                    {[
                      "Lấy lại gốc nhanh chóng cho học sinh mất kiến thức",
                      "Bồi dưỡng phương pháp giải nhanh trắc nghiệm & tự luận",
                      "Khóa học chuyên sâu luyện thi vào lớp 10 chất lượng",
                      "Cam kết lộ trình tiến bộ vượt bậc học kỳ II"
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-50">
                  <a
                    href="#contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3.5 text-center text-sm font-bold text-white hover:bg-slate-800 transition-colors shadow-sm"
                  >
                    Đăng Ký Khối THCS
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Lead Generation & Contact Us */}
        <section id="contact" className="py-20 bg-slate-50/50 relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Contact Information & Map Embed */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <span className="text-xs font-bold text-yellow-600 uppercase tracking-widest bg-yellow-100/50 px-3.5 py-1.5 rounded-full self-start">
                  Liên Hệ Ngay
                </span>
                <h2 className="mt-4 text-3xl font-extrabold text-slate-900 tracking-tight">
                  Kết Nối Với Lớp Toán Cô Trà
                </h2>
                <p className="mt-4 text-base text-slate-500 font-light leading-relaxed">
                  Hãy liên hệ với chúng tôi để nhận lộ trình tư vấn học tập chi tiết nhất cho con và sắp xếp lịch học thử hoàn toàn miễn phí.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-700">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Điện thoại Hotline</h4>
                      <p className="text-slate-600 text-sm mt-0.5">09xx xxx xxx (Cô Trà)</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-700">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Địa chỉ lớp học</h4>
                      <p className="text-slate-600 text-sm mt-0.5">Khu đô thị mới, Cầu Giấy, Hà Nội</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-700">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Email liên hệ</h4>
                      <p className="text-slate-600 text-sm mt-0.5">toancotra.edu@gmail.com</p>
                    </div>
                  </div>
                </div>

                {/* Google Maps mock placeholder */}
                <div className="mt-8 rounded-2xl overflow-hidden border border-slate-100 shadow-sm h-48 bg-slate-200 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-slate-200/50 pointer-events-none"></div>
                  <MapPin className="h-8 w-8 text-yellow-500 animate-bounce relative z-10" />
                  <span className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-lg text-[10px] font-bold text-slate-700 border border-slate-150 text-center shadow-md">
                    Bản Đồ Chỉ Đường - Cầu Giấy, Hà Nội
                  </span>
                </div>
              </div>

              {/* Stateful Contact Lead Form */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 shadow-xl p-8 relative">
                <div className="absolute -top-3 -right-3 bg-yellow-400 text-slate-900 text-[10px] font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider rotate-12 flex items-center gap-1 shadow-md">
                  <Sparkles className="h-3 w-3" /> Quà tặng 100% học thử
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900">
                  Đăng Ký Tư Vấn & Học Thử Miễn Phí
                </h3>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed font-light">
                  Phụ huynh vui lòng để lại thông tin chính xác. Cô Trà sẽ liên hệ lại trực tiếp trong vòng 12 giờ làm việc.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div>
                    <label htmlFor="parentName" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Họ Tên Phụ Huynh
                    </label>
                    <input
                      type="text"
                      id="parentName"
                      name="parentName"
                      required
                      placeholder="Ví dụ: Nguyễn Văn A"
                      value={formData.parentName}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium text-slate-900 placeholder-slate-400 focus:border-yellow-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/10 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="phoneNumber" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Số Điện Thoại Liên Hệ
                    </label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      required
                      placeholder="Ví dụ: 0912 345 678"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium text-slate-900 placeholder-slate-400 focus:border-yellow-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/10 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="studentGrade" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Khối Lớp Của Học Sinh
                    </label>
                    <select
                      id="studentGrade"
                      name="studentGrade"
                      value={formData.studentGrade}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium text-slate-900 focus:border-yellow-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/10 transition-all"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((grade) => (
                        <option key={grade} value={`Lớp ${grade}`}>
                          Lớp {grade} {grade <= 5 ? "(Tiểu học)" : "(Trung học cơ sở)"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full rounded-xl bg-yellow-400 py-4 font-bold text-slate-900 shadow-lg shadow-yellow-400/20 hover:bg-yellow-500 transition-colors flex items-center justify-center gap-2 mt-8"
                  >
                    <Send className="h-4 w-4" />
                    Đăng Ký Ngay
                  </motion.button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-slate-900 py-12 text-slate-400 text-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6">
          <div>
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-yellow-400 font-extrabold text-[12px] text-slate-900">
                T
              </div>
              <span className="font-extrabold text-white">Toán Cô Trà</span>
            </div>
            <p className="mt-2 text-xs">
              © {new Date().getFullYear()} Toán Cô Trà. Tất cả bản quyền được bảo lưu.
            </p>
          </div>
          <div className="flex gap-6 text-xs font-semibold">
            <a href="#" className="hover:text-white">Điều khoản sử dụng</a>
            <a href="#" className="hover:text-white">Chính sách bảo mật</a>
          </div>
        </div>
      </footer>

      {/* Stateful Success Modal using Framer Motion */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md px-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-2xl p-8 relative text-center overflow-hidden"
            >
              {/* Confetti decoration */}
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-yellow-400 to-amber-500"></div>
              
              <button
                onClick={() => setIsSubmitted(false)}
                className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-6">
                <CheckCircle className="h-8 w-8" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Đăng Ký Thành Công!
              </h3>
              
              <p className="mt-3 text-slate-500 text-sm leading-relaxed font-light">
                Cảm ơn Quý phụ huynh <strong>{formData.parentName}</strong> đã tin chọn Toán Cô Trà. Chúng tôi đã ghi nhận số điện thoại <strong>{formData.phoneNumber}</strong> của con đang học <strong>{formData.studentGrade}</strong>.
              </p>

              <div className="mt-5 p-4 rounded-2xl bg-yellow-50/50 border border-yellow-100 text-xs text-yellow-800 font-medium">
                ✨ Món quà buổi học thử miễn phí đã được dành riêng cho con. Cô Trà sẽ liên hệ trực tiếp tư vấn lộ trình học tập trong vòng 12h!
              </div>

              <button
                onClick={() => setIsSubmitted(false)}
                className="w-full mt-6 rounded-xl bg-slate-900 py-3.5 font-bold text-white hover:bg-slate-800 transition-colors"
              >
                Đóng
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
