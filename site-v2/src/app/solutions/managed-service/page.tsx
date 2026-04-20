import Link from "next/link";
import type { Metadata } from "next";
import { categoryMeta } from "@/lib/solutions";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";

export const metadata: Metadata = {
  title: `${categoryMeta["managed-service"].title} | AXN AI`,
  description: categoryMeta["managed-service"].description,
};

export default function ManagedServicePage() {
  return (
    <>
      {/* === Hero === */}
      <section className="relative overflow-hidden bg-gradient-to-b from-pwc-bg-gray via-white to-white">
        <div className="pwc-container py-20 md:py-28 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-pwc-primary-300 bg-pwc-primary-100 px-3 py-1 text-pwc-caption font-medium text-pwc-primary-500">
                <span className="h-1.5 w-1.5 rounded-full bg-pwc-primary-500" />
                Managed Services
              </span>

              <h1
                className="mt-6 font-bold tracking-tight text-pwc-black"
                style={{ fontSize: "clamp(30px, 4.6vw, 48px)", lineHeight: 1.2 }}
              >
                전문 인력 채용에{" "}
                <span className="text-pwc-primary-500">6개월,</span>
                <br />
                삼일에{" "}
                <span className="text-pwc-primary-500">위임하면 1주.</span>
              </h1>

              <p className="mt-6 max-w-xl text-pwc-body text-pwc-gray-600 leading-relaxed">
                Back-office 업무부터 경영진 브리핑까지 — 삼일의 도메인
                전문가가 <strong className="font-semibold text-pwc-black">고객의 핵심 업무</strong>를
                대행합니다. 규제 대응·감사 대응까지 원스톱으로 해결하고,
                핵심 사업에만 집중하세요.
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
                {[
                  "도메인 전문 인력",
                  "감독 당국 대응",
                  "SLA 기반 운영",
                ].map((item) => (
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
                ))}
              </div>
            </div>

            {/* Visual: 3 Managed Service mockups */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-pwc-primary-200 via-pwc-primary-100 to-transparent blur-3xl opacity-60" />

              <div className="relative space-y-5">
                {/* Mockup 1 — Easy View Market: Weekly Brief */}
                <div className="rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        Easy View Market · Weekly Brief
                      </span>
                    </div>
                    <span className="rounded-full bg-pwc-primary-100 px-2 py-0.5 text-[10px] font-semibold text-pwc-primary-500">
                      W47 / 2025
                    </span>
                  </div>
                  <div className="p-4 space-y-2.5">
                    <p className="text-[12px] font-semibold text-pwc-black">
                      경영진 맞춤 이슈 3선
                    </p>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-pwc-primary-500" />
                      <div className="flex-1">
                        <p className="text-[12px] text-pwc-black">
                          미 연준 FOMC, <strong>금리 25bp 인하</strong> 전망
                        </p>
                        <p className="text-[10px] text-pwc-gray-500">
                          환율·조달비용 영향 시뮬레이션 포함
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-pwc-primary-500" />
                      <div className="flex-1">
                        <p className="text-[12px] text-pwc-black">
                          경쟁사 B, <strong>ESG 공시</strong> 범위 확대 발표
                        </p>
                        <p className="text-[10px] text-pwc-gray-500">
                          당사 대응 방안 3가지 제시
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-pwc-primary-500" />
                      <div className="flex-1">
                        <p className="text-[12px] text-pwc-black">
                          공정위 규제 신규 발표 — <strong>의견 기한 12/15</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mockup 2 — Payroll Insight Report */}
                <div className="ml-8 rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        급여 아웃소싱 · Compliance Report
                      </span>
                    </div>
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                      ✓ 신고 완료
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <p className="text-[10px] text-pwc-gray-500">
                          급여 총액
                        </p>
                        <p className="mt-1 text-[14px] font-bold text-pwc-black">
                          ₩1.28억
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-pwc-gray-500">
                          원천세
                        </p>
                        <p className="mt-1 text-[14px] font-bold text-pwc-black">
                          ₩12.4M
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-pwc-gray-500">
                          4대보험
                        </p>
                        <p className="mt-1 text-[14px] font-bold text-pwc-black">
                          ₩9.8M
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 space-y-1.5 border-t border-pwc-gray-200 pt-3">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-pwc-black">
                          원천세 신고 (12/10)
                        </span>
                        <span className="text-green-700">✓ 완료</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-pwc-black">
                          4대보험 신고 (12/15)
                        </span>
                        <span className="text-green-700">✓ 완료</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-pwc-black">
                          연말정산 준비 (01/15)
                        </span>
                        <span className="text-yellow-700">진행중</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mockup 3 — AWM Innovation: Fund Operations */}
                <div className="rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        AWM Innovation · Fund Ops
                      </span>
                    </div>
                    <span className="rounded-full bg-pwc-primary-100 px-2 py-0.5 text-[10px] font-semibold text-pwc-primary-500">
                      24/26 처리
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-pwc-gray-500">
                      금일 운영 현황 · 26개 펀드
                    </p>
                    <div className="mt-3 space-y-1.5 text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        <span className="flex-1 text-pwc-black">
                          NAV 산정 완료
                        </span>
                        <span className="font-semibold text-pwc-black">
                          26 건
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        <span className="flex-1 text-pwc-black">
                          감독당국 보고서 제출
                        </span>
                        <span className="font-semibold text-pwc-black">
                          24 건
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-yellow-500" />
                        <span className="flex-1 text-pwc-black">
                          LP 리포팅
                        </span>
                        <span className="font-semibold text-pwc-black">
                          18 건
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-pwc-primary-500" />
                        <span className="flex-1 text-pwc-black">
                          규제 대응 (진행중)
                        </span>
                        <span className="font-semibold text-pwc-primary-500">
                          2 건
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
              {categoryMeta["managed-service"].tagline}
            </strong>{" "}
            — {categoryMeta["managed-service"].description}
          </p>
        </div>
      </section>

      <CategoryProductGrid category="managed-service" />
    </>
  );
}
