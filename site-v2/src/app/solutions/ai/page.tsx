import Link from "next/link";
import type { Metadata } from "next";
import { categoryMeta } from "@/lib/solutions";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";

export const metadata: Metadata = {
  title: `${categoryMeta.ai.title} | AXN AI`,
  description: categoryMeta.ai.description,
};

export default function AiSolutionsPage() {
  return (
    <>
      {/* === Hero === */}
      <section className="relative overflow-hidden bg-gradient-to-b from-pwc-bg-gray via-white to-white">
        <div className="pwc-container py-20 md:py-28 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-pwc-primary-300 bg-pwc-primary-100 px-3 py-1 text-pwc-caption font-medium text-pwc-primary-500">
                <span className="h-1.5 w-1.5 rounded-full bg-pwc-primary-500" />
                AI Solutions
              </span>

              <h1
                className="mt-6 font-bold tracking-tight text-pwc-black"
                style={{ fontSize: "clamp(30px, 4.6vw, 48px)", lineHeight: 1.2 }}
              >
                IFRS 해석에 반나절,
                <br />
                리스 마감에 <span className="text-pwc-primary-500">5일.</span>
                <br />
                올해도 이대로 가실 건가요?
              </h1>

              <p className="mt-6 max-w-xl text-pwc-body text-pwc-gray-600 leading-relaxed">
                삼일회계법인의 Digital & AI는 회계·세무·리스 업무를{" "}
                <strong className="font-semibold text-pwc-black">
                  최대 90%
                </strong>
                까지 자동화합니다. K-IFRS 기준과 매주 업데이트되는 세법·판례를
                학습한 생성형 AI가 전문가와 함께 일합니다.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/request" className="pwc-btn-primary">
                  소개자료 무료로 받기
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <Link href="/#product-tour" className="pwc-btn-secondary">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-pwc-primary-500"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  2분 데모 영상 보기
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-pwc-caption text-pwc-gray-500">
                {["K-IFRS 기준 적용", "매주 법령·판례 업데이트", "엔터프라이즈 보안"].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-2">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-pwc-primary-500"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Visual: 3 stacked AI product mockups */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-pwc-primary-200 via-pwc-primary-100 to-transparent blur-3xl opacity-60" />

              <div className="relative space-y-5">
                {/* Mockup 1 — Accounting Insights (AI Q&A) */}
                <div className="rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center gap-2 border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                    <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                      Accounting Insights
                    </span>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="inline-block rounded-lg rounded-tl-sm bg-pwc-gray-100 px-3 py-2 text-[13px] text-pwc-black">
                      K-IFRS 16 리스 인식 기준이 어떻게 되나요?
                    </div>
                    <div className="ml-4 rounded-lg rounded-tr-sm bg-pwc-primary-100 px-3 py-2.5 text-[12px] leading-relaxed text-pwc-black">
                      리스이용자는 <strong>사용권자산</strong>과{" "}
                      <strong>리스부채</strong>를 인식합니다.
                      <span className="mt-1 block text-[10px] text-pwc-primary-500">
                        📎 K-IFRS 제1116호 22항
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mockup 2 — Document AI (Contract review) */}
                <div className="ml-8 rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        Document AI · 계약 검토
                      </span>
                    </div>
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-700">
                      리스크 2건
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-start gap-2 rounded-md border-l-2 border-red-400 bg-red-50/60 px-3 py-2">
                      <span className="text-[11px] font-bold text-red-600">
                        ⚠
                      </span>
                      <div className="flex-1">
                        <p className="text-[12px] font-medium text-pwc-black">
                          면책 조항 누락
                        </p>
                        <p className="text-[10px] text-pwc-gray-500">
                          §7 책임제한 미흡 — 표준 대비 차이
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 rounded-md border-l-2 border-pwc-primary-400 bg-pwc-primary-100/40 px-3 py-2">
                      <span className="text-[11px] font-bold text-pwc-primary-500">
                        i
                      </span>
                      <div className="flex-1">
                        <p className="text-[12px] font-medium text-pwc-black">
                          지급 조건 확인 필요
                        </p>
                        <p className="text-[10px] text-pwc-gray-500">
                          Net 90 → 내부기준 Net 60
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mockup 3 — Lease AI (auto journal) */}
                <div className="rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        Lease AI · 자동 분개
                      </span>
                    </div>
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                      ✓ IFRS 16
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-pwc-gray-500">
                      서울사옥 임대차계약 (5년, 월 1,200만)
                    </p>
                    <div className="mt-3 overflow-hidden rounded-md border border-pwc-gray-200 text-[11px]">
                      <div className="grid grid-cols-12 bg-pwc-gray-100 px-3 py-1.5 font-semibold text-pwc-gray-600">
                        <span className="col-span-6">계정</span>
                        <span className="col-span-3 text-right">차변</span>
                        <span className="col-span-3 text-right">대변</span>
                      </div>
                      <div className="grid grid-cols-12 items-center border-t border-pwc-gray-200 px-3 py-1.5 text-pwc-black">
                        <span className="col-span-6">사용권자산</span>
                        <span className="col-span-3 text-right font-medium">
                          652,431,000
                        </span>
                        <span className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-12 items-center border-t border-pwc-gray-200 px-3 py-1.5 text-pwc-black">
                        <span className="col-span-6">리스부채</span>
                        <span className="col-span-3" />
                        <span className="col-span-3 text-right font-medium">
                          652,431,000
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category description band */}
      <section className="border-y border-pwc-border bg-pwc-bg-gray">
        <div className="pwc-container py-10">
          <p className="mx-auto max-w-3xl text-center text-pwc-body text-pwc-gray-600">
            <strong className="text-pwc-black">
              {categoryMeta.ai.tagline}
            </strong>{" "}
            — {categoryMeta.ai.description}
          </p>
        </div>
      </section>

      <CategoryProductGrid category="ai" />
    </>
  );
}
