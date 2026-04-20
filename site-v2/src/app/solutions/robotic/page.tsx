import Link from "next/link";
import type { Metadata } from "next";
import { categoryMeta } from "@/lib/solutions";
import { CategoryProductGrid } from "@/components/CategoryProductGrid";

export const metadata: Metadata = {
  title: `${categoryMeta.robotic.title} | AXN AI`,
  description: categoryMeta.robotic.description,
};

export default function RoboticPage() {
  return (
    <>
      {/* === Hero === */}
      <section className="relative overflow-hidden bg-gradient-to-b from-pwc-bg-gray via-white to-white">
        <div className="pwc-container py-20 md:py-28 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-pwc-primary-300 bg-pwc-primary-100 px-3 py-1 text-pwc-caption font-medium text-pwc-primary-500">
                <span className="h-1.5 w-1.5 rounded-full bg-pwc-primary-500" />
                Robotic Applications
              </span>

              <h1
                className="mt-6 font-bold tracking-tight text-pwc-black"
                style={{ fontSize: "clamp(30px, 4.6vw, 48px)", lineHeight: 1.2 }}
              >
                공시 마감까지 <span className="text-pwc-primary-500">72시간.</span>
                <br />
                올해도 전 팀이{" "}
                <span className="text-pwc-primary-500">밤샘</span>하실 건가요?
              </h1>

              <p className="mt-6 max-w-xl text-pwc-body text-pwc-gray-600 leading-relaxed">
                재무제표 작성·XBRL 태깅·그룹사 공시까지 — 삼일의 Robotic
                Applications는 반복 업무를{" "}
                <strong className="font-semibold text-pwc-black">
                  수백 시간
                </strong>{" "}
                절감하고, 기업 스스로 Risk를 효과적으로 관리하게 합니다.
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
                  "K-IFRS 공시 자동화",
                  "그룹사 동시 처리",
                  "감사인 적합성 검증",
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

            {/* Visual: 3 Robotic product mockups */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-pwc-primary-200 via-pwc-primary-100 to-transparent blur-3xl opacity-60" />

              <div className="relative space-y-5">
                {/* Mockup 1 — Robotic PA: Smart Reviewer */}
                <div className="rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        Robotic PA · Smart Reviewer
                      </span>
                    </div>
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-semibold text-red-700">
                      오류 3건
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <p className="text-[11px] text-pwc-gray-500">
                      연결재무제표 검토 · 2025년 12월
                    </p>
                    <div className="flex items-start gap-2 rounded-md border-l-2 border-red-400 bg-red-50/60 px-3 py-2">
                      <span className="text-[11px] font-bold text-red-600">
                        ⚠
                      </span>
                      <div className="flex-1">
                        <p className="text-[12px] font-medium text-pwc-black">
                          주석 12. 차입금 · 합계 불일치
                        </p>
                        <p className="text-[10px] text-pwc-gray-500">
                          본문 합계 1,245,300 ≠ 주석 합계 1,245,100
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 rounded-md border-l-2 border-pwc-primary-400 bg-pwc-primary-100/40 px-3 py-2">
                      <span className="text-[11px] font-bold text-pwc-primary-500">
                        i
                      </span>
                      <div className="flex-1">
                        <p className="text-[12px] font-medium text-pwc-black">
                          현금흐름표 · 자본적 지출 분류 확인
                        </p>
                        <p className="text-[10px] text-pwc-gray-500">
                          투자활동 vs 영업활동 구분 재검토 권고
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mockup 2 — Robotic XBRL: Tagging Validation */}
                <div className="ml-8 rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        Robotic XBRL · Validation
                      </span>
                    </div>
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                      98% 통과
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <p className="text-[11px] text-pwc-gray-500">
                      XBRL Tagging 적합성 · 총 1,284 태그
                    </p>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-pwc-gray-100">
                      <div className="h-full w-[98%] rounded-full bg-green-500" />
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-md bg-pwc-gray-100 py-2">
                        <p className="text-[14px] font-bold text-pwc-black">
                          1,258
                        </p>
                        <p className="text-[9px] text-pwc-gray-500">통과</p>
                      </div>
                      <div className="rounded-md bg-yellow-50 py-2">
                        <p className="text-[14px] font-bold text-yellow-700">
                          22
                        </p>
                        <p className="text-[9px] text-pwc-gray-500">경고</p>
                      </div>
                      <div className="rounded-md bg-red-50 py-2">
                        <p className="text-[14px] font-bold text-red-700">4</p>
                        <p className="text-[9px] text-pwc-gray-500">오류</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mockup 3 — 공정위 공시 Dashboard */}
                <div className="rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        공정위 공시 · 그룹사 Dashboard
                      </span>
                    </div>
                    <span className="rounded-full bg-pwc-primary-100 px-2 py-0.5 text-[10px] font-semibold text-pwc-primary-500">
                      7/12 완료
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="overflow-hidden rounded-md border border-pwc-gray-200 text-[11px]">
                      <div className="grid grid-cols-12 bg-pwc-gray-100 px-3 py-1.5 font-semibold text-pwc-gray-600">
                        <span className="col-span-6">계열사</span>
                        <span className="col-span-3">상태</span>
                        <span className="col-span-3 text-right">DSD</span>
                      </div>
                      {[
                        { name: "A홀딩스", status: "완료", color: "green" },
                        { name: "B전자", status: "완료", color: "green" },
                        { name: "C화학", status: "진행중", color: "yellow" },
                        { name: "D에너지", status: "대기", color: "gray" },
                      ].map((row) => (
                        <div
                          key={row.name}
                          className="grid grid-cols-12 items-center border-t border-pwc-gray-200 px-3 py-1.5 text-pwc-black"
                        >
                          <span className="col-span-6">{row.name}</span>
                          <span className="col-span-3">
                            <span
                              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
                                row.color === "green"
                                  ? "bg-green-100 text-green-700"
                                  : row.color === "yellow"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-pwc-gray-100 text-pwc-gray-500"
                              }`}
                            >
                              {row.status}
                            </span>
                          </span>
                          <span className="col-span-3 text-right text-pwc-primary-500">
                            {row.color === "green" ? "자동생성" : "—"}
                          </span>
                        </div>
                      ))}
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
              {categoryMeta.robotic.tagline}
            </strong>{" "}
            — {categoryMeta.robotic.description}
          </p>
        </div>
      </section>

      <CategoryProductGrid category="robotic" />
    </>
  );
}
