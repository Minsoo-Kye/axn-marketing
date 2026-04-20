import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "도입 사례 | AXN AI",
  description:
    "AXN AI를 도입한 기업들의 실제 성과와 변화 이야기를 확인해보세요.",
};

const cases = [
  {
    industry: "제조업 (글로벌)",
    company: "A사",
    solution: "Accounting Insights + Lease AI",
    outcome: "월마감 5일 → 2일",
    summary:
      "반복 분개 자동화와 IFRS 16 리스 처리 자동화로 결산 속도를 3배 높였습니다.",
    metric: "70%",
    metricLabel: "시간 절감",
  },
  {
    industry: "유통/리테일",
    company: "B사",
    solution: "Document AI",
    outcome: "계약 검토 시간 80% 단축",
    summary:
      "대량의 공급사 계약서를 AI로 자동 검토하여 법무팀 병목을 제거했습니다.",
    metric: "80%",
    metricLabel: "검토 시간 단축",
  },
  {
    industry: "금융업",
    company: "C사",
    solution: "Tax Agent",
    outcome: "세무 검토 리스크 제로",
    summary:
      "최신 예규·판례 자동 반영으로 세무 리스크 사전 식별률이 크게 향상됐습니다.",
    metric: "60%",
    metricLabel: "리서치 시간 단축",
  },
  {
    industry: "IT/서비스",
    company: "D사",
    solution: "Enterprise AI",
    outcome: "AI 도입 로드맵 수립",
    summary:
      "AI 성숙도 진단부터 우선순위 Use Case 12건 도출까지 6주 만에 완료했습니다.",
    metric: "12+",
    metricLabel: "Use Case 발굴",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-pwc-bg-gray to-white">
        <div className="pwc-container py-16 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-pwc-label font-semibold text-pwc-primary-500">
              CASE STUDIES
            </span>
            <h1 className="mt-4 text-pwc-title1 font-bold tracking-tight">
              AXN AI 도입 기업의 성과
            </h1>
            <p className="mt-4 text-pwc-body text-pwc-gray-600">
              실제 기업들이 AXN AI를 통해 이룬 변화와 성과를 확인해보세요.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="pwc-container pb-20">
          <div className="grid gap-6 md:grid-cols-2">
            {cases.map((c) => (
              <article
                key={c.company}
                className="pwc-card group cursor-pointer"
              >
                <div className="flex items-center gap-2 text-pwc-caption text-pwc-gray-500">
                  <span className="rounded-full border border-pwc-border px-2 py-0.5">
                    {c.industry}
                  </span>
                  <span>·</span>
                  <span>{c.solution}</span>
                </div>

                <h3 className="mt-4 text-pwc-title4 font-bold">
                  {c.company} — {c.outcome}
                </h3>
                <p className="mt-3 text-pwc-body text-pwc-gray-600 leading-relaxed">
                  {c.summary}
                </p>

                <div className="mt-6 flex items-end justify-between border-t border-pwc-gray-200 pt-6">
                  <div>
                    <p className="text-pwc-title2 font-bold text-pwc-primary-500">
                      {c.metric}
                    </p>
                    <p className="mt-1 text-pwc-caption text-pwc-gray-500">
                      {c.metricLabel}
                    </p>
                  </div>
                  <span className="text-pwc-label font-medium text-pwc-gray-400">
                    Coming Soon
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-pwc-bg-gray">
        <div className="pwc-container py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-pwc-title3 font-bold">
              우리 회사의 성과를 만들 차례입니다
            </h2>
            <p className="mt-4 text-pwc-body text-pwc-gray-600">
              상세 사례와 ROI 분석이 담긴 소개자료를 받아보세요.
            </p>
            <Link href="/request" className="pwc-btn-primary mt-6">
              소개자료 무료로 받기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
