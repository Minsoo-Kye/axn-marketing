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
      {/* === Narrative Manifesto Hero — Soft Peach Wash === */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pwc-primary-100 via-white to-pwc-primary-100">
        {/* decorative layers — subtle orange glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(55rem 28rem at 12% 18%, rgba(255,178,127,0.35), transparent 60%), radial-gradient(48rem 24rem at 88% 82%, rgba(255,135,0,0.18), transparent 60%)",
          }}
        />

        <div className="relative pwc-container py-24 md:py-36 lg:py-44">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-pwc-primary-300 bg-white/80 backdrop-blur px-3 py-1 text-pwc-caption font-medium text-pwc-primary-500">
              <span className="h-1.5 w-1.5 rounded-full bg-pwc-primary-500" />
              Samil Digital Finance Portal
            </span>

            <h1
              className="mt-8 font-bold tracking-tight text-pwc-black"
              style={{
                fontSize: "clamp(32px, 5vw, 60px)",
                lineHeight: 1.15,
              }}
            >
              <span className="text-pwc-primary-500">AI</span>가 판단하고,
              <br />
              <span className="text-pwc-primary-500">RPA</span>가 실행하며,
              <br />
              <span className="text-pwc-primary-500">전문가</span>가 완성합니다.
            </h1>

            <div className="mx-auto mt-10 max-w-2xl space-y-2.5 text-pwc-body md:text-[20px] md:leading-[30px] text-pwc-gray-600">
              <p>
                지능이 필요한 판단은{" "}
                <strong className="font-semibold text-pwc-black">AI</strong>에게,
              </p>
              <p>
                정형화된 반복 처리는{" "}
                <strong className="font-semibold text-pwc-black">RPA</strong>에게,
              </p>
              <p>
                최종 책임과 감리는{" "}
                <strong className="font-semibold text-pwc-black">전문가</strong>가
                직접.
              </p>
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-pwc-subBody text-pwc-gray-500">
              삼일회계법인이 제공하는 통합 Digital Finance Portal —
              <strong className="font-semibold text-pwc-gray-600"> 18개</strong>의
              솔루션으로 회계·재무·세무의 모든 Layer를 디지털 전환합니다.
            </p>

            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
              <Link href="#chapter-ai" className="pwc-btn-secondary">
                포트폴리오 살펴보기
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
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </Link>
            </div>

            {/* Portfolio stats bar */}
            <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 divide-x divide-pwc-border rounded-2xl border border-pwc-border bg-white/80 backdrop-blur shadow-sm">
              {[
                { num: "6", label: "AI Solutions", sub: "지능화" },
                { num: "6", label: "Robotic", sub: "자동화" },
                { num: "6", label: "Managed Service", sub: "운영 위임" },
              ].map((s) => (
                <div key={s.label} className="px-4 py-5 text-center">
                  <p className="text-pwc-title2 font-bold text-pwc-primary-500">
                    {s.num}
                  </p>
                  <p className="mt-1 text-pwc-label font-semibold text-pwc-black">
                    {s.label}
                  </p>
                  <p className="mt-0.5 text-pwc-caption text-pwc-gray-500">
                    {s.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Scroll indicator */}
            <div className="mt-12 flex justify-center text-pwc-gray-400">
              <svg
                width="20"
                height="28"
                viewBox="0 0 24 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="animate-bounce"
              >
                <rect x="7" y="1" width="10" height="17" rx="5" />
                <line x1="12" y1="6" x2="12" y2="10" />
              </svg>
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
              2분 만에 이해하는 포트폴리오
            </h2>
            <p className="mt-4 text-pwc-body text-white/70">
              AI · Robotic · Managed Service — 18개 솔루션의 핵심을 짧은 영상으로 확인하세요.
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
          </div>
        </div>
      </section>

      {/* === 3 Chapters (zigzag) === */}
      {/* --- Chapter 1: AI Solutions (image LEFT, text RIGHT) --- */}
      <section id="chapter-ai" className="bg-white">
        <div className="pwc-container py-20 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Visual */}
            <div className="order-2 lg:order-1">
              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-pwc-primary-200 via-pwc-primary-100 to-transparent blur-3xl opacity-60" />
                <div className="relative rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        Accounting Insights
                      </span>
                    </div>
                    <span className="rounded-full bg-pwc-primary-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-pwc-primary-500">
                      AI
                    </span>
                  </div>
                  <div className="p-5 space-y-3">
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
                    <div className="inline-block rounded-lg rounded-tl-sm bg-pwc-gray-100 px-3 py-2 text-[13px] text-pwc-black">
                      관련 주석 작성 예시도 보여주세요
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <p className="text-pwc-caption font-semibold uppercase tracking-wider text-pwc-primary-500">
                Chapter 01 · AI Solutions
              </p>
              <h2 className="mt-3 text-pwc-title2 font-bold tracking-tight">
                지능화 — K-IFRS와 세법을 이해하는 AI
              </h2>
              <p className="mt-5 text-pwc-body text-pwc-gray-600 leading-relaxed">
                회계·세무·재무의 복잡한 판단을 생성형 AI가 보조합니다.
                기준서·판례·계약 코퍼스로 파인튜닝된 삼일 AI는 전문가가
                확인만 하면 되는 수준의 답을 제시합니다.
              </p>

              <ul className="mt-7 space-y-3">
                {getSolutionsByCategory("ai")
                  .slice(0, 3)
                  .map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/solutions/${item.slug}`}
                        className="group flex items-center gap-3 rounded-md px-3 py-2.5 -mx-3 transition-colors hover:bg-pwc-primary-100"
                      >
                        <span className="flex h-8 w-8 flex-none items-center justify-center rounded bg-pwc-gray-100 text-pwc-primary-500">
                          <SolutionIcon
                            name={item.icon}
                            className="h-4 w-4"
                          />
                        </span>
                        <span className="flex-1 text-pwc-subTitle2 font-semibold text-pwc-black">
                          {item.name}
                        </span>
                        <span className="text-pwc-caption text-pwc-gray-500 transition-colors group-hover:text-pwc-primary-500">
                          {item.tagline}
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-pwc-gray-400 transition-all group-hover:translate-x-1 group-hover:text-pwc-primary-500"
                        >
                          <polyline points="9 6 15 12 9 18" />
                        </svg>
                      </Link>
                    </li>
                  ))}
              </ul>

              <Link
                href="/solutions/ai"
                className="mt-8 inline-flex items-center gap-2 text-pwc-subTitle2 font-semibold text-pwc-primary-500 hover:text-pwc-primary-400"
              >
                AI Solutions 전체 6개 보기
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
            </div>
          </div>
        </div>
      </section>

      {/* --- Chapter 2: Robotic (text LEFT, image RIGHT) --- */}
      <section id="chapter-robotic" className="bg-pwc-bg-gray">
        <div className="pwc-container py-20 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Text */}
            <div>
              <p className="text-pwc-caption font-semibold uppercase tracking-wider text-pwc-primary-500">
                Chapter 02 · Robotic Applications
              </p>
              <h2 className="mt-3 text-pwc-title2 font-bold tracking-tight">
                자동화 — 결산·공시·XBRL을 매일 자동으로
              </h2>
              <p className="mt-5 text-pwc-body text-pwc-gray-600 leading-relaxed">
                정형화된 반복 업무는 RPA가 24시간 대신합니다. 재무제표
                검토부터 XBRL 태깅, 그룹사 공시 동시 처리까지 — 사람의 손을
                거치던 모든 공정을 자동화합니다.
              </p>

              <ul className="mt-7 space-y-3">
                {getSolutionsByCategory("robotic")
                  .slice(0, 3)
                  .map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/solutions/${item.slug}`}
                        className="group flex items-center gap-3 rounded-md bg-white px-3 py-2.5 transition-colors hover:bg-pwc-primary-100"
                      >
                        <span className="flex h-8 w-8 flex-none items-center justify-center rounded bg-pwc-gray-100 text-pwc-primary-500">
                          <SolutionIcon
                            name={item.icon}
                            className="h-4 w-4"
                          />
                        </span>
                        <span className="flex-1 text-pwc-subTitle2 font-semibold text-pwc-black">
                          {item.name}
                        </span>
                        <span className="text-pwc-caption text-pwc-gray-500 transition-colors group-hover:text-pwc-primary-500">
                          {item.tagline}
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-pwc-gray-400 transition-all group-hover:translate-x-1 group-hover:text-pwc-primary-500"
                        >
                          <polyline points="9 6 15 12 9 18" />
                        </svg>
                      </Link>
                    </li>
                  ))}
              </ul>

              <Link
                href="/solutions/robotic"
                className="mt-8 inline-flex items-center gap-2 text-pwc-subTitle2 font-semibold text-pwc-primary-500 hover:text-pwc-primary-400"
              >
                Robotic Applications 전체 6개 보기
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
            </div>

            {/* Visual */}
            <div>
              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-pwc-primary-200 via-pwc-primary-100 to-transparent blur-3xl opacity-60" />
                <div className="relative rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        Robotic XBRL · Validation
                      </span>
                    </div>
                    <span className="rounded-full bg-pwc-primary-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-pwc-primary-500">
                      Robotic
                    </span>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-[11px] text-pwc-gray-500">
                      XBRL Tagging 적합성 · 총 1,284 태그
                    </p>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-pwc-gray-100">
                      <div className="h-full w-[98%] rounded-full bg-green-500" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-md bg-pwc-gray-100 py-2.5">
                        <p className="text-[16px] font-bold text-pwc-black">
                          1,258
                        </p>
                        <p className="text-[9px] text-pwc-gray-500">통과</p>
                      </div>
                      <div className="rounded-md bg-yellow-50 py-2.5">
                        <p className="text-[16px] font-bold text-yellow-700">
                          22
                        </p>
                        <p className="text-[9px] text-pwc-gray-500">경고</p>
                      </div>
                      <div className="rounded-md bg-red-50 py-2.5">
                        <p className="text-[16px] font-bold text-red-700">
                          4
                        </p>
                        <p className="text-[9px] text-pwc-gray-500">오류</p>
                      </div>
                    </div>
                    <div className="border-t border-pwc-gray-200 pt-3 text-[11px] text-pwc-gray-500">
                      <div className="flex items-center justify-between">
                        <span>처리 시간</span>
                        <span className="font-semibold text-pwc-black">
                          2시간 → <span className="text-pwc-primary-500">4분</span>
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

      {/* --- Chapter 3: Managed Services (image LEFT, text RIGHT) --- */}
      <section id="chapter-managed" className="bg-white">
        <div className="pwc-container py-20 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Visual */}
            <div className="order-2 lg:order-1">
              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-pwc-primary-200 via-pwc-primary-100 to-transparent blur-3xl opacity-60" />
                <div className="relative rounded-xl border border-pwc-border bg-white shadow-xl overflow-hidden">
                  <div className="flex items-center justify-between border-b border-pwc-gray-200 bg-pwc-bg-gray px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="ml-3 text-[11px] font-medium text-pwc-gray-500">
                        Easy View Market · Weekly Brief
                      </span>
                    </div>
                    <span className="rounded-full bg-pwc-primary-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-pwc-primary-500">
                      Managed
                    </span>
                  </div>
                  <div className="p-5 space-y-2.5">
                    <p className="text-[12px] font-semibold text-pwc-black">
                      경영진 맞춤 이슈 3선 · W47 / 2025
                    </p>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-pwc-primary-500" />
                      <p className="text-[12px] text-pwc-black">
                        미 연준 FOMC, <strong>금리 25bp 인하</strong> 전망
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-pwc-primary-500" />
                      <p className="text-[12px] text-pwc-black">
                        경쟁사 B, <strong>ESG 공시</strong> 범위 확대 발표
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-pwc-primary-500" />
                      <p className="text-[12px] text-pwc-black">
                        공정위 규제 신규 — <strong>의견 12/15</strong>
                      </p>
                    </div>
                    <div className="mt-2 border-t border-pwc-gray-200 pt-3 text-[11px] text-pwc-gray-500">
                      <div className="flex items-center justify-between">
                        <span>작성자</span>
                        <span className="font-semibold text-pwc-black">
                          삼일 도메인 전문가
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <p className="text-pwc-caption font-semibold uppercase tracking-wider text-pwc-primary-500">
                Chapter 03 · Managed Services
              </p>
              <h2 className="mt-3 text-pwc-title2 font-bold tracking-tight">
                운영 위임 — 도메인 전문가를 내부 인력처럼
              </h2>
              <p className="mt-5 text-pwc-body text-pwc-gray-600 leading-relaxed">
                채용·유지 부담 없이 삼일의 도메인 전문가가 고객 업무를 직접
                수행합니다. 급여·연말정산·경영 브리핑·금융사 백오피스까지,
                핵심 업무에 집중하고 운영은 위임하세요.
              </p>

              <ul className="mt-7 space-y-3">
                {getSolutionsByCategory("managed-service")
                  .slice(0, 3)
                  .map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/solutions/${item.slug}`}
                        className="group flex items-center gap-3 rounded-md px-3 py-2.5 -mx-3 transition-colors hover:bg-pwc-primary-100"
                      >
                        <span className="flex h-8 w-8 flex-none items-center justify-center rounded bg-pwc-gray-100 text-pwc-primary-500">
                          <SolutionIcon
                            name={item.icon}
                            className="h-4 w-4"
                          />
                        </span>
                        <span className="flex-1 text-pwc-subTitle2 font-semibold text-pwc-black">
                          {item.name}
                        </span>
                        <span className="text-pwc-caption text-pwc-gray-500 transition-colors group-hover:text-pwc-primary-500">
                          {item.tagline}
                        </span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-pwc-gray-400 transition-all group-hover:translate-x-1 group-hover:text-pwc-primary-500"
                        >
                          <polyline points="9 6 15 12 9 18" />
                        </svg>
                      </Link>
                    </li>
                  ))}
              </ul>

              <Link
                href="/solutions/managed-service"
                className="mt-8 inline-flex items-center gap-2 text-pwc-subTitle2 font-semibold text-pwc-primary-500 hover:text-pwc-primary-400"
              >
                Managed Services 전체 6개 보기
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
            </div>
          </div>
        </div>
      </section>

      {/* === Case Study (3 cases, one per category) === */}
      <section className="bg-white">
        <div className="pwc-container py-20 md:py-24">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-pwc-label font-semibold text-pwc-primary-500">
              CASE STUDY
            </span>
            <h2 className="mt-3 text-pwc-title2 font-bold tracking-tight">
              3가지 축, 3가지 변화
            </h2>
            <p className="mt-4 text-pwc-body text-pwc-gray-600">
              AI · Robotic · Managed Service를 각각 도입한 고객사의 실제 성과.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                cat: "AI",
                industry: "글로벌 제조업",
                metric: "−70%",
                metricLabel: "월마감 소요 시간",
                headline: "신입도 시니어 수준의 결산 품질",
                body: "K-IFRS 기준 AI 답변으로 회계 이슈 리서치 시간이 대폭 감소. 월마감 기간 5일 → 2일로 단축.",
                quote:
                  "신입 담당자도 AI의 도움으로 시니어 수준의 결산 품질을 낼 수 있게 됐습니다.",
                person: "김** 재무팀장",
                company: "글로벌 제조업 A사",
                solution: "Accounting Insights",
                slug: "accounting-insights",
              },
              {
                cat: "Robotic",
                industry: "그룹사 (12개 계열)",
                metric: "−90%",
                metricLabel: "공시 처리 시간",
                headline: "그룹사 공시 12곳, 한 번에 자동 처리",
                body: "공정위 공시·DSD 생성을 12개 계열사 동시에 자동화. 담당 인력을 전략 업무로 재배치.",
                quote:
                  "공시 시즌의 야근이 사실상 사라졌습니다. 담당자가 검토와 분석에 집중할 수 있게 됐어요.",
                person: "박** 그룹공시팀장",
                company: "지주회사 B사",
                solution: "공정위 공시 플랫폼",
                slug: "ftc-disclosure",
              },
              {
                cat: "Managed",
                industry: "자산운용사",
                metric: "1주",
                metricLabel: "내 운영 체계 전환",
                headline: "미들·백오피스 즉시 외부화",
                body: "AWM Innovation으로 LP·펀드·규제 대응 업무를 위임. 내부 인력은 운용·영업 전략에 집중.",
                quote:
                  "삼일 전문가팀이 바로 투입돼 1주 안에 기존 운영을 대체했습니다. 퀄리티는 오히려 상승.",
                person: "이** 운영본부장",
                company: "자산운용사 C사",
                solution: "AWM Innovation",
                slug: "awm-innovation",
              },
            ].map((c) => (
              <article
                key={c.cat}
                className="flex flex-col rounded-2xl border border-pwc-border bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full bg-pwc-primary-100 px-2.5 py-0.5 text-pwc-caption font-semibold uppercase tracking-wider text-pwc-primary-500">
                    {c.cat}
                  </span>
                  <span className="text-pwc-caption text-pwc-gray-500">
                    {c.industry}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-[40px] font-bold leading-none text-pwc-primary-500">
                    {c.metric}
                  </span>
                  <span className="text-pwc-caption text-pwc-gray-500">
                    {c.metricLabel}
                  </span>
                </div>

                <h3 className="mt-5 text-pwc-subTitle1 font-bold text-pwc-black">
                  {c.headline}
                </h3>
                <p className="mt-3 text-pwc-subBody text-pwc-gray-600 leading-relaxed">
                  {c.body}
                </p>

                <blockquote className="mt-6 rounded-lg bg-pwc-bg-gray p-4 text-pwc-subBody text-pwc-black leading-relaxed">
                  &ldquo;{c.quote}&rdquo;
                  <footer className="mt-3 text-pwc-caption text-pwc-gray-500">
                    — {c.person} · {c.company}
                  </footer>
                </blockquote>

                <Link
                  href={`/solutions/${c.slug}`}
                  className="mt-6 inline-flex items-center gap-1 text-pwc-label font-semibold text-pwc-primary-500 hover:text-pwc-primary-400"
                >
                  {c.solution} 자세히 →
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/case-studies" className="pwc-btn-secondary">
              더 많은 도입 사례 보기
            </Link>
          </div>
        </div>
      </section>

      {/* === Lead Magnet — 3 guides === */}
      <section className="bg-pwc-bg-gray">
        <div className="pwc-container py-20 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-pwc-label font-semibold text-pwc-primary-500">
              FREE GUIDE
            </span>
            <h2 className="mt-3 text-pwc-title2 font-bold tracking-tight">
              가장 궁금한 축부터 시작해보세요
            </h2>
            <p className="mt-4 text-pwc-body text-pwc-gray-600">
              3개 카테고리별 도입 가이드를 무료로 제공합니다. 필요한 가이드를
              선택해 소개자료와 함께 받아보세요.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {[
              {
                cat: "AI",
                title: "AI 도입 가이드",
                icon: "📘",
                pages: "PDF 28p",
                points: [
                  "AI 성숙도 자가진단",
                  "AI Use Case 10종",
                  "ROI 산정 템플릿",
                ],
                requestQuery: "?interest=ai",
              },
              {
                cat: "Robotic",
                title: "RPA 자동화 가이드",
                icon: "📙",
                pages: "PDF 24p",
                points: [
                  "업무별 자동화 매핑",
                  "공시·XBRL 자동화 체크리스트",
                  "투자 회수 모델",
                ],
                requestQuery: "?interest=robotic",
              },
              {
                cat: "Managed",
                title: "Managed Service 가이드",
                icon: "📗",
                pages: "PDF 22p",
                points: [
                  "아웃소싱 범위 설계",
                  "내부 vs 외부 운영 비교",
                  "계약 구조 · SLA 가이드",
                ],
                requestQuery: "?interest=managed-service",
              },
            ].map((g) => (
              <div
                key={g.cat}
                className="flex flex-col rounded-2xl border border-pwc-border bg-white p-7 shadow-sm transition-all hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{g.icon}</span>
                  <span className="rounded-full bg-pwc-gray-100 px-2.5 py-0.5 text-pwc-caption font-medium text-pwc-gray-600">
                    {g.pages}
                  </span>
                </div>

                <p className="mt-5 text-pwc-caption font-semibold uppercase tracking-wider text-pwc-primary-500">
                  {g.cat}
                </p>
                <h3 className="mt-1 text-pwc-title4 font-bold text-pwc-black">
                  {g.title}
                </h3>

                <ul className="mt-5 space-y-2 border-t border-pwc-gray-200 pt-5">
                  {g.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-pwc-subBody text-pwc-gray-600"
                    >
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
                      {p}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/request${g.requestQuery}`}
                  className="pwc-btn-primary mt-7 w-full"
                >
                  가이드 받기
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-pwc-caption text-pwc-gray-500">
            요청 시 이메일로 즉시 자료 발송 · 담당 컨설턴트 1영업일 내 연락
          </p>
        </div>
      </section>

      {/* === Trust Bar === */}
      <section className="border-y border-pwc-border bg-white">
        <div className="pwc-container py-10">
          <p className="text-center text-pwc-caption uppercase tracking-wider text-pwc-gray-500">
            국내외 주요 기업들이 삼일 Digital Finance Portal과 함께합니다
          </p>
          <div className="mt-6 grid grid-cols-2 items-center gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
            {[
              { name: "SKT", sub: "SK Telecom" },
              { name: "삼성E&A", sub: "Samsung E&A" },
              { name: "현대글로비스", sub: "Hyundai Glovis" },
              { name: "한화오션", sub: "Hanwha Ocean" },
              { name: "제일기획", sub: "Cheil Worldwide" },
              { name: "한국석유공사", sub: "KNOC" },
              { name: "휴맥스", sub: "Humax" },
              { name: "기획재정부", sub: "MOEF" },
            ].map((c) => (
              <div
                key={c.name}
                className="group flex h-14 flex-col items-center justify-center rounded-md border border-pwc-gray-200 bg-white px-2 transition-all hover:border-pwc-primary-300 hover:bg-pwc-primary-100/40"
              >
                <span className="text-pwc-label font-semibold text-pwc-gray-600 transition-colors group-hover:text-pwc-primary-500">
                  {c.name}
                </span>
                <span className="mt-0.5 text-[10px] text-pwc-gray-400">
                  {c.sub}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-pwc-caption text-pwc-gray-400">
            * 외 다수 — 제조·금융·서비스·공공 전 산업에 걸친 Tier-1 기업 도입
          </p>
        </div>
      </section>
    </>
  );
}
