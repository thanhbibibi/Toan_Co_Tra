import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Toán Cô Trà - Khơi Dậy Đam Mê & Tư Duy Toán Học Lớp 1-9",
  description: "Trung tâm Toán cô Trà cung cấp chương trình Toán học chất lượng cao, cá nhân hóa cho học sinh Tiểu học (Lớp 1-5) và THCS (Lớp 6-9). Giúp con vững kiến thức, phát triển tư duy logic và tự tin đạt điểm 9, 10.",
  keywords: "toán cô trà, học toán lớp 1-9, toán tư duy, ôn thi vào 10, trung tâm toán chất lượng cao",
  authors: [{ name: "Toán Cô Trà" }],
  openGraph: {
    title: "Toán Cô Trà - Khơi Dậy Đam Mê & Tư Duy Toán Học Lớp 1-9",
    description: "Chương trình Toán học chất lượng cao, cá nhân hóa giúp học sinh vững vàng kiến thức và phát triển tư duy logic.",
    type: "website",
    locale: "vi_VN",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${outfit.variable} font-sans h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-800 selection:bg-yellow-200 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}

