import { Suspense } from "react";
import type { Metadata } from "next";
import { RequestForm } from "./RequestForm";

export const metadata: Metadata = {
  title: "소개자료 요청 | AXN AI",
  description:
    "Digital & AI 솔루션의 상세 소개자료를 무료로 받아보세요. 담당 컨설턴트가 1영업일 내 연락드립니다.",
};

export default function RequestPage() {
  return (
    <section className="bg-pwc-bg-gray">
      <div className="pwc-container py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-pwc-primary-300 bg-pwc-primary-100 px-3 py-1 text-pwc-caption font-medium text-pwc-primary-500">
              무료 자료
            </span>
            <h1 className="mt-5 text-pwc-title1 font-bold tracking-tight">
              소개자료 무료로 받기
            </h1>
            <p className="mt-4 text-pwc-body text-pwc-gray-600">
              입력해주신 이메일로 상세 소개자료를 즉시 보내드리고,
              <br className="hidden sm:block" />
              담당 컨설턴트가 1영업일 내 연락드립니다.
            </p>
          </div>

          <div className="mt-10">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-pwc-border bg-white p-10 text-center text-pwc-gray-500">
                  로딩 중...
                </div>
              }
            >
              <RequestForm />
            </Suspense>
          </div>

          <div className="mt-8 text-center text-pwc-caption text-pwc-gray-500">
            ⏱️ 평균 작성 시간: 30초 · 🔒 입력 정보는 안전하게 보호됩니다
          </div>
        </div>
      </div>
    </section>
  );
}
