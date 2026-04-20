import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "회사 소개 | AXN AI",
  description:
    "AXN AI는 회계·재무·세무 분야에 특화된 Digital & AI 솔루션을 제공합니다.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-pwc-bg-gray to-white">
        <div className="pwc-container py-16 md:py-20">
          <div className="mx-auto max-w-3xl">
            <span className="text-pwc-label font-semibold text-pwc-primary-500">
              ABOUT
            </span>
            <h1 className="mt-4 text-pwc-title1 font-bold tracking-tight">
              회계·재무·세무에 특화된
              <br />
              Digital & AI 솔루션
            </h1>
            <p className="mt-6 text-pwc-body text-pwc-gray-600 leading-relaxed">
              AXN AI는 축적된 회계·재무·세무 전문 지식과 최신 AI 기술을
              결합하여, 기업의 반복 업무를 자동화하고 데이터 기반 의사결정을
              지원합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="pwc-container pb-20">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "전문성",
                body: "수십 년간 축적된 회계·세무 전문 지식이 제품에 녹아 있습니다.",
              },
              {
                title: "최신 AI 기술",
                body: "생성형 AI, RAG, 에이전트 기술을 실무에 적용합니다.",
              },
              {
                title: "엔터프라이즈 신뢰성",
                body: "데이터 보안, 감사 가능성, 규제 준수를 최우선으로 합니다.",
              },
            ].map((v) => (
              <div key={v.title} className="pwc-card">
                <h3 className="text-pwc-subTitle1 font-semibold">{v.title}</h3>
                <p className="mt-3 text-pwc-body text-pwc-gray-600 leading-relaxed">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-pwc-bg-gray">
        <div className="pwc-container py-16 text-center">
          <h2 className="text-pwc-title3 font-bold">
            AXN AI와 함께 시작하세요
          </h2>
          <p className="mt-4 text-pwc-body text-pwc-gray-600">
            먼저 소개자료로 저희가 어떤 가치를 드릴 수 있는지 확인해보세요.
          </p>
          <Link href="/request" className="pwc-btn-primary mt-6">
            소개자료 받기
          </Link>
        </div>
      </section>
    </>
  );
}
