import Link from "next/link";
import {
  solutions,
  categoryMeta,
  getSolutionsByCategory,
  type Category,
} from "@/lib/solutions";
import { SolutionIcon } from "@/components/SolutionIcon";

const pillarCategories: Category[] = ["ai", "robotic", "managed-service"];

export default function Home() {
  return (
    <>
      {/* === Hero === */}
      <section className="relative overflow-hidden bg-gradient-to-b from-pwc-bg-gray via-white to-white">
        <div className="pwc-container py-20 md:py-28 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-pwc-primary-300 bg-pwc-primary-100 px-3 py-1 text-pwc-caption font-medium text-pwc-primary-500">
                <span className="h-1.5 w-1.5 rounded-full bg-pwc-primary-500" />
                재무·회계·세무 담당자들이 묻습니다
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
                삼일회계법인의 Digital & AI는 회계·세무·리스 업무를 <strong className="font-semibold text-pwc-black">최대 90%</strong>까지
                자동화합니다. K-IFRS 기준과 매주 업데이트되는 세법·판례를 학습한
                생성형 AI가 전문가와 함께 일합니다.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="#product-tour" className="pwc-btn-secondary">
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
                <div className="flex items-center gap-2">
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
                  K-IFRS 기준 적용
                </div>
                <div className="flex items-center gap-2">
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
                  매주 법령·판례 업데이트
                </div>
                <div className="flex items-center gap-2">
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
                  엔터프라이즈 보안
                </div>
              </div>
            </div>

            {/* Visual: 3 stacked product screenshot mockups */}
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
                      <span className="text-[11px] font-bold text-red-600">⚠</span>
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
                      <span className="text-[11px] font-bold text-pwc-primary-500">i</span>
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

      {/* === Product Tour (Demo Video) === */}
      <section id="product-tour" className="bg-pwc-black">
        <div className="pwc-container py-20 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-pwc-label font-semibold text-pwc-primary-400">
              PRODUCT TOUR
            </span>
            <h2 className="mt-3 text-pwc-title2 font-bold tracking-tight text-white">
              2분 만에 이해하는 Digital & AI
            </h2>
            <p className="mt-4 text-pwc-body text-white/70">
              실제 솔루션 화면과 핵심 기능을 짧은 영상으로 먼저 확인하세요.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-5xl">
            <div className="aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-pwc-gray-600 to-pwc-black ring-1 ring-white/10 shadow-2xl">
              {/*
                Replace with real embed when ready. Example:
                <iframe
                  src="https://www.youtube.com/embed/VIDEO_ID"
                  title="Digital & AI Product Tour"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              */}
              <button
                type="button"
                className="group relative flex h-full w-full items-center justify-center"
                aria-label="데모 영상 재생"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="relative flex flex-col items-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-pwc-primary-400 text-white shadow-xl transition-transform group-hover:scale-110">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-1"
                    >
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </span>
                  <p className="mt-5 text-pwc-label font-medium text-white/80">
                    데모 영상 준비 중 · 먼저 소개자료로 확인하세요
                  </p>
                </div>
              </button>
            </div>

            <div className="mt-8 flex justify-center">
              <Link
                href="/#solutions"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-transparent px-6 py-3 text-white font-medium transition-colors hover:bg-white/10"
              >
                6가지 솔루션 살펴보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* === Problem Section === */}
      <section className="bg-white">
        <div className="pwc-container py-20 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-pwc-label font-semibold text-pwc-primary-500">
              PROBLEM
            </span>
            <h2 className="mt-3 text-pwc-title2 font-bold tracking-tight">
              혹시, 지금도 이렇게 일하고 계신가요?
            </h2>
            <p className="mt-4 text-pwc-body text-pwc-gray-600">
              재무·회계·세무 담당자들이 매일 마주하는 &lsquo;사람이 해야만 하는&rsquo;
              반복 업무들.
              <br className="hidden sm:block" />
              한 번 체크해보세요.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl space-y-3">
            {[
              {
                slug: "lease-ai",
                tag: "Lease AI",
                title: "리스 계약서 200건을 엑셀로 수기 관리",
                detail:
                  "계약 변경이 생길 때마다 수백 건의 재평가를 직접 계산 — 누락 한 건이 감사 지적으로 이어집니다.",
              },
              {
                slug: "accounting-insights",
                tag: "Accounting Insights",
                title: "K-IFRS 기준서 조항 찾느라 반나절",
                detail:
                  "복잡한 거래 하나에 기준서·해석·Q&A를 넘나들며 근거를 취합 — 신입은 사실상 시니어에게 매번 물어봐야 합니다.",
              },
              {
                slug: "document-ai",
                tag: "Document AI",
                title: "공급사 계약서 법무팀 검토 대기 3일",
                detail:
                  "표준 대비 어떤 조항이 문제인지 한눈에 안 보여 담당자가 수작업으로 비교 — 그 사이 사업부는 발이 묶입니다.",
              },
              {
                slug: "tax-agent",
                tag: "Tax Agent",
                title: "세법 예규·판례가 매주 업데이트",
                detail:
                  "신고 시점과 차이 나는 해석 하나가 수억 원대 세무 리스크로 돌아옵니다. 그렇다고 매주 읽을 시간은 없습니다.",
              },
              {
                slug: "enterprise-ai",
                tag: "Enterprise AI",
                title: "감사인 질의 대응에 이틀, 매번 반복",
                detail:
                  "같은 근거 자료를 매 감사마다 다시 취합·재작성 — 본업 시간은 계속 줄어만 갑니다.",
              },
            ].map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="group flex items-start gap-4 rounded-xl border border-pwc-border bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-pwc-primary-300 hover:shadow-md md:p-6"
              >
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-md border-2 border-pwc-border bg-white transition-colors group-hover:border-pwc-primary-400 group-hover:bg-pwc-primary-100">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-pwc-primary-500 opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <div className="flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-pwc-subTitle2 font-semibold text-pwc-black">
                      {item.title}
                    </h3>
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-pwc-primary-100 px-2.5 py-0.5 text-pwc-caption font-medium text-pwc-primary-500 transition-colors group-hover:bg-pwc-primary-400 group-hover:text-white">
                      {item.tag} 자세히
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform group-hover:translate-x-0.5"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                  </div>
                  <p className="mt-2 text-pwc-subBody text-pwc-gray-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-pwc-body text-pwc-gray-600">
              <strong className="text-pwc-black">2개 이상 해당되신다면</strong>,
              소개자료에서 해결 방법을 확인하세요.
            </p>
            <Link href="/request" className="pwc-btn-primary mt-5">
              소개자료 무료로 받기
            </Link>
          </div>
        </div>
      </section>

      {/* === 3 Pillars === */}
      <section id="solutions" className="bg-pwc-bg-gray">
        <div className="pwc-container py-20 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-pwc-label font-semibold text-pwc-primary-500">
              OUR PORTFOLIO
            </span>
            <h2 className="mt-3 text-pwc-title2 font-bold tracking-tight">
              삼일이 제공하는 3가지 축
            </h2>
            <p className="mt-4 text-pwc-body text-pwc-gray-600">
              AI 기반 지능화, RPA 기반 자동화, 그리고 도메인 전문가가 운영하는
              Managed Service까지 —
              <br className="hidden sm:block" />
              재무·회계·세무 업무의 모든 Layer를 커버합니다.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pillarCategories.map((cat) => {
              const meta = categoryMeta[cat];
              const items = getSolutionsByCategory(cat).slice(0, 4);
              return (
                <div
                  key={cat}
                  className="flex flex-col rounded-2xl border border-pwc-border bg-white p-7 shadow-sm transition-all hover:shadow-lg"
                >
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-pwc-primary-100 px-3 py-1 text-pwc-caption font-medium text-pwc-primary-500">
                    {meta.tagline}
                  </span>
                  <h3 className="mt-4 text-pwc-title4 font-bold text-pwc-black">
                    {meta.title}
                  </h3>
                  <p className="mt-3 text-pwc-subBody text-pwc-gray-600 leading-relaxed">
                    {meta.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-pwc-gray-200 pt-5">
                    {items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/solutions/${item.slug}`}
                          className="group flex items-center justify-between rounded-md px-2 py-2 -mx-2 transition-colors hover:bg-pwc-primary-100"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-7 w-7 flex-none items-center justify-center rounded bg-pwc-gray-100 text-pwc-primary-500 group-hover:bg-white">
                              <SolutionIcon
                                name={item.icon}
                                className="h-4 w-4"
                              />
                            </span>
                            <span className="text-pwc-label font-medium text-pwc-black">
                              {item.name}
                            </span>
                          </div>
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-pwc-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-pwc-primary-500"
                          >
                            <polyline points="9 6 15 12 9 18" />
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={meta.href}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-md border border-pwc-primary-400 bg-white px-5 py-2.5 text-pwc-primary-500 font-semibold transition-colors hover:bg-pwc-primary-400 hover:text-white"
                  >
                    전체 보기
                    <svg
                      width="14"
                      height="14"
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* === Case Study === */}
      <section className="bg-white">
        <div className="pwc-container py-20 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-pwc-label font-semibold text-pwc-primary-500">
                CASE STUDY
              </span>
              <h2 className="mt-3 text-pwc-title2 font-bold tracking-tight">
                실제 도입 기업의 성과
              </h2>
              <p className="mt-4 text-pwc-body text-pwc-gray-600 leading-relaxed">
                글로벌 제조업 A사는 AXN AI 도입 후 월마감 기간이
                크게 단축되었고, 회계 이슈 대응 품질도 향상됐습니다.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-pwc-primary-100 text-pwc-primary-500 font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="text-pwc-subTitle2 font-semibold">
                      월마감 기간 5일 → 2일로 단축
                    </h4>
                    <p className="mt-1 text-pwc-subBody text-pwc-gray-600">
                      반복 분개·대조 업무 자동화로 결산 속도 3배 향상
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-pwc-primary-100 text-pwc-primary-500 font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="text-pwc-subTitle2 font-semibold">
                      회계 이슈 대응 시간 70% 절감
                    </h4>
                    <p className="mt-1 text-pwc-subBody text-pwc-gray-600">
                      K-IFRS 기준 AI 답변으로 리서치 소요 시간 대폭 감소
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-pwc-primary-100 text-pwc-primary-500 font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="text-pwc-subTitle2 font-semibold">
                      주요 조항 누락 리스크 제로
                    </h4>
                    <p className="mt-1 text-pwc-subBody text-pwc-gray-600">
                      계약서 AI 검토로 표준 대비 차이점 자동 탐지
                    </p>
                  </div>
                </div>
              </div>

              <Link href="/case-studies" className="pwc-btn-secondary mt-8">
                더 많은 사례 보기
              </Link>
            </div>

            <div className="relative">
              <div className="rounded-2xl border border-pwc-border bg-pwc-bg-gray p-8 lg:p-10">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-pwc-primary-400"
                >
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                  <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                </svg>

                <p className="mt-6 text-pwc-title4 font-semibold leading-relaxed text-pwc-black">
                  &ldquo;신입 회계 담당자도 AI의 도움으로
                  시니어 수준의 결산 품질을 낼 수 있게 됐습니다.
                  도입 3개월 만에 체감할 수 있는 변화였어요.&rdquo;
                </p>

                <div className="mt-8 flex items-center gap-4 border-t border-pwc-border pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pwc-primary-400 text-white font-bold">
                    K
                  </div>
                  <div>
                    <p className="text-pwc-subTitle2 font-semibold">김** 재무팀장</p>
                    <p className="text-pwc-caption text-pwc-gray-500">
                      글로벌 제조업 A사
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === Lead Magnet / CTA === */}
      <section className="bg-pwc-bg-gray">
        <div className="pwc-container py-20 md:py-24">
          <div className="rounded-2xl bg-gradient-to-br from-pwc-primary-500 to-pwc-primary-400 p-10 md:p-14 lg:p-16 text-white shadow-lg">
            <div className="grid items-center gap-10 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-pwc-caption font-medium backdrop-blur">
                  무료 자료
                </span>
                <h2 className="mt-4 text-pwc-title2 font-bold tracking-tight">
                  Digital & AI 도입 가이드북
                  <br />
                  지금 무료로 받아보세요
                </h2>
                <p className="mt-5 text-pwc-body text-white/90 leading-relaxed">
                  6가지 솔루션의 상세 소개, 도입 사례, ROI 계산
                  템플릿이 포함된 30페이지 분량의 가이드북입니다.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-pwc-label text-white/95">
                  <span className="flex items-center gap-2">
                    📘 PDF 30페이지
                  </span>
                  <span className="flex items-center gap-2">
                    📊 ROI 계산기
                  </span>
                  <span className="flex items-center gap-2">
                    🎯 사례 분석
                  </span>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="rounded-xl bg-white p-6 text-pwc-black shadow-xl">
                  <p className="text-pwc-subTitle2 font-semibold">
                    지금 요청하면
                  </p>
                  <p className="mt-2 text-pwc-subBody text-pwc-gray-600">
                    이메일로 즉시 자료를 보내드리고, 담당 컨설턴트가
                    1영업일 내 연락드립니다.
                  </p>

                  <Link
                    href="/request"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-pwc-primary-400 py-3.5 text-white font-semibold transition-colors hover:bg-pwc-primary-500"
                  >
                    소개자료 요청하기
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

                  <p className="mt-3 text-center text-pwc-caption text-pwc-gray-500">
                    30초 안에 요청 완료
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === Trust Bar === */}
      <section className="border-y border-pwc-border bg-white">
        <div className="pwc-container py-8">
          <p className="text-center text-pwc-caption uppercase tracking-wider text-pwc-gray-500">
            국내외 주요 기업들이 AXN AI와 함께합니다
          </p>
          <div className="mt-5 grid grid-cols-3 items-center gap-6 md:grid-cols-6">
            {[
              "Company A",
              "Company B",
              "Company C",
              "Company D",
              "Company E",
              "Company F",
            ].map((name) => (
              <div
                key={name}
                className="flex h-10 items-center justify-center rounded bg-pwc-gray-100 text-pwc-caption font-medium text-pwc-gray-500"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
