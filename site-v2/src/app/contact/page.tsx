import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "문의하기 | AXN AI",
  description:
    "AXN AI 도입에 관한 모든 문의는 아래 연락처로 언제든지 연락주세요.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-pwc-bg-gray to-white">
        <div className="pwc-container py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-pwc-label font-semibold text-pwc-primary-500">
              CONTACT
            </span>
            <h1 className="mt-4 text-pwc-title1 font-bold tracking-tight">
              도입 문의 & 컨설팅 상담
            </h1>
            <p className="mt-4 text-pwc-body text-pwc-gray-600">
              AXN AI 도입, POC, 맞춤 컨설팅 등 어떤 문의든 환영합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="pwc-container pb-20">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="pwc-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-pwc-primary-100 text-pwc-primary-500">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <h3 className="mt-5 text-pwc-subTitle1 font-semibold">이메일</h3>
              <p className="mt-2 text-pwc-body text-pwc-gray-600">
                담당 컨설턴트가 1영업일 내 답변드립니다.
              </p>
              <a
                href="mailto:contact@axn-ai.example"
                className="mt-4 inline-block text-pwc-subTitle2 font-semibold text-pwc-primary-500 hover:underline"
              >
                contact@axn-ai.example
              </a>
            </div>

            <div className="pwc-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-pwc-primary-100 text-pwc-primary-500">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <h3 className="mt-5 text-pwc-subTitle1 font-semibold">전화</h3>
              <p className="mt-2 text-pwc-body text-pwc-gray-600">
                평일 09:00 – 18:00
              </p>
              <a
                href="tel:+82-2-0000-0000"
                className="mt-4 inline-block text-pwc-subTitle2 font-semibold text-pwc-primary-500 hover:underline"
              >
                02-0000-0000
              </a>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-5xl rounded-2xl border border-pwc-border bg-pwc-bg-gray p-8 md:p-10">
            <div className="grid items-center gap-6 md:grid-cols-3">
              <div className="md:col-span-2">
                <h3 className="text-pwc-title4 font-bold">
                  소개자료 먼저 받아보시겠어요?
                </h3>
                <p className="mt-3 text-pwc-body text-pwc-gray-600">
                  솔루션의 상세 내용, 도입 사례, ROI 계산 자료를 이메일로
                  즉시 발송해드립니다.
                </p>
              </div>
              <div className="md:text-right">
                <Link href="/request" className="pwc-btn-primary">
                  소개자료 요청
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
