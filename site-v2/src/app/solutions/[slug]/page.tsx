import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { solutions, getSolutionBySlug } from "@/lib/solutions";
import { SolutionIcon } from "@/components/SolutionIcon";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) return { title: "Solution not found" };
  return {
    title: `${sol.name} | AXN AI`,
    description: sol.summary,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) notFound();

  const others = solutions.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-pwc-bg-gray to-white">
        <div className="pwc-container py-16 md:py-20">
          <Link
            href="/#solutions"
            className="inline-flex items-center gap-1 text-pwc-caption text-pwc-gray-500 hover:text-pwc-primary-500"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            솔루션 목록
          </Link>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-pwc-primary-100 text-pwc-primary-500">
                <SolutionIcon name={sol.icon} className="h-7 w-7" />
              </div>

              <h1 className="mt-6 text-pwc-title1 font-bold tracking-tight text-pwc-black">
                {sol.name}
              </h1>
              <p className="mt-3 text-pwc-title4 text-pwc-primary-500 font-medium">
                {sol.tagline}
              </p>
              <p className="mt-6 text-pwc-body text-pwc-gray-600 leading-relaxed">
                {sol.description}
              </p>

              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-pwc-border bg-white px-4 py-2">
                <span className="text-pwc-caption text-pwc-gray-500">
                  추천 대상
                </span>
                <span className="text-pwc-label font-semibold text-pwc-black">
                  {sol.audience}
                </span>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="sticky top-24 rounded-2xl border border-pwc-border bg-white p-6 shadow-sm">
                <h3 className="text-pwc-subTitle2 font-semibold">
                  {sol.name} 소개자료 받기
                </h3>
                <p className="mt-2 text-pwc-subBody text-pwc-gray-600">
                  이메일로 상세 자료를 바로 보내드립니다.
                </p>
                <Link
                  href={`/request?solution=${sol.slug}`}
                  className="pwc-btn-primary mt-5 w-full"
                >
                  무료 소개자료 요청
                </Link>
                <Link
                  href="/contact"
                  className="pwc-btn-secondary mt-2 w-full"
                >
                  상담 문의하기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white">
        <div className="pwc-container py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-pwc-label font-semibold text-pwc-primary-500">
              FEATURES
            </span>
            <h2 className="mt-3 text-pwc-title3 font-bold tracking-tight">
              {sol.name}의 주요 기능
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {sol.features.map((f, i) => (
              <div key={f.title} className="pwc-card">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-pwc-primary-100 text-pwc-primary-500 font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-pwc-subTitle2 font-semibold text-pwc-black">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-pwc-subBody text-pwc-gray-600 leading-relaxed">
                      {f.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="bg-pwc-bg-gray">
        <div className="pwc-container py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-pwc-label font-semibold text-pwc-primary-500">
              OUTCOMES
            </span>
            <h2 className="mt-3 text-pwc-title3 font-bold tracking-tight">
              도입 후 기대 효과
            </h2>
          </div>

          <div className="mx-auto mt-12 max-w-3xl space-y-4">
            {sol.outcomes.map((o) => (
              <div
                key={o}
                className="flex items-center gap-4 rounded-lg border border-pwc-border bg-white p-5"
              >
                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-pwc-primary-400 text-white">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <p className="text-pwc-subTitle2 font-semibold text-pwc-black">
                  {o}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white">
        <div className="pwc-container py-20">
          <div className="rounded-2xl bg-gradient-to-br from-pwc-primary-500 to-pwc-primary-400 p-10 md:p-14 text-center text-white">
            <h2 className="text-pwc-title2 font-bold tracking-tight">
              {sol.name}, 지금 시작해보세요
            </h2>
            <p className="mt-4 text-pwc-body text-white/90">
              상세 소개자료를 받아보시면 도입 프로세스와 비용을 확인할 수 있습니다.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={`/request?solution=${sol.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-pwc-primary-500 font-semibold transition-colors hover:bg-pwc-gray-100"
              >
                무료 소개자료 요청
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-transparent px-6 py-3 text-white font-semibold transition-colors hover:bg-white/10"
              >
                컨설턴트 상담
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-white">
        <div className="pwc-container pb-20">
          <h2 className="text-pwc-title4 font-bold tracking-tight">
            다른 솔루션도 확인해보세요
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/solutions/${o.slug}`}
                className="group rounded-lg border border-pwc-border bg-white p-6 transition-all hover:border-pwc-primary-300 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pwc-primary-100 text-pwc-primary-500">
                  <SolutionIcon name={o.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-pwc-subTitle2 font-semibold">
                  {o.name}
                </h3>
                <p className="mt-2 text-pwc-subBody text-pwc-gray-600 line-clamp-2">
                  {o.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
