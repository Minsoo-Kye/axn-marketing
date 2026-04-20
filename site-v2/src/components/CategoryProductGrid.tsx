import Link from "next/link";
import { type Category, getSolutionsByCategory } from "@/lib/solutions";
import { SolutionIcon } from "@/components/SolutionIcon";

type Props = {
  category: Category;
};

export function CategoryProductGrid({ category }: Props) {
  const items = getSolutionsByCategory(category);

  return (
    <section className="bg-white">
      <div className="pwc-container py-16 md:py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-pwc-label font-semibold text-pwc-primary-500">
            PRODUCT LINEUP
          </span>
          <h2 className="mt-3 text-pwc-title3 font-bold tracking-tight">
            전체 상품 살펴보기
          </h2>
        </div>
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
  );
}
