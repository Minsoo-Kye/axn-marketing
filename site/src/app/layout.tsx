import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "AXN Marketing | Digital & AI Solutions",
  description:
    "회계·재무·세무 분야에 특화된 Digital & AI 솔루션으로 기업의 반복 업무를 자동화하고 데이터 기반 의사결정을 지원합니다.",
  keywords: [
    "PwC",
    "삼일회계법인",
    "AI 회계",
    "AI 세무",
    "Digital AI",
    "Enterprise AI",
    "회계 자동화",
  ],
  openGraph: {
    title: "AXN Marketing | Digital & AI Solutions",
    description:
      "AI 기반 회계·세무·재무 자동화 솔루션 — 무료 소개자료를 받아보세요.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-pwc-black">
        <Header />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
