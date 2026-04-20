import Link from "next/link";
import {
  type Category,
  categoryMeta,
  getSolutionsByCategory,
} from "@/lib/solutions";
import { SolutionIcon } from "@/components/SolutionIcon";

type Props = {
  category: Category;
};

export function CategoryLanding({ category }: Props) {
  const meta = categoryMeta[category];
  const items = getSolutionsByCategory(category);

  return (
    <>
      <section className="bg-gradient-to-b from-pwc-bg-gray to-white">
        <div className="pwc-container py-16 md:py-20">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-pwc-primary-300 bg-pwc-primary-100 px-3 py-1 text-pwc-caption font-medium text-pwc-primary-500">
              <span className="h-1.5 w-1.5 rounded-full bg-pwc-primary-500" />
              {meta.tagline}
            </span>
            <h1 className="mt-5 text-pwc-title1 font-bold tracking-tight">
              {meta.title}
            </h1>
            <p className="mt-5 text-pwc-body text-pwc-gray-600 leading-relaxed">
              {meta.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/request" className="pwc-btn-primary">
                소개자료 받기
              </Link>
              <Link href="/contact" className="pwc-btn-secondary">
                컨설턴트 문의
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="pwc-container pb-20">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group relative flex flex-col rounded-lg border border-pwc-border bg-white p-7 transition-all hover:-translate-y-1 hover:border-pwc-primary-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-pwc-primary-100 text-pwc-primary-500 transition-colors group-hover:bg-pwc-primary-400 group-hover:text-white">
                  <SolutionIcon name={s.icon} />
                </div>

                <h3 className="mt-5 text-pwc-subTitle1 font-semibold text-pwc-black">
                  {s.name}
                </h3>
                <p className="mt-2 text-pwc-label text-pwc-primary-500 font-medium">
                  {s.tagline}
                </p>
                <p className="mt-3 text-pwc-subBody text-pwc-gray-600 leading-relaxed">
                  {s.summary}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-pwc-gray-200 pt-4">
                  <span className="text-pwc-caption text-pwc-gray-500">
                    {s.audience}
                  </span>
                  <span className="inline-flex items-center gap-1 text-pwc-label font-medium text-pwc-primary-500">
                    자세히 보기
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
