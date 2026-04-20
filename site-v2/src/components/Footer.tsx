import Link from "next/link";
import { categoryMeta, getSolutionsByCategory } from "@/lib/solutions";
import { PwcLogo } from "./PwcLogo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-pwc-border bg-pwc-bg-gray">
      <div className="pwc-container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <PwcLogo height={40} />
              <span className="h-5 w-px bg-pwc-gray-300" aria-hidden />
              <span className="text-pwc-label font-medium tracking-tight text-pwc-black">
                Digital Finance Portal
              </span>
            </Link>
            <p className="mt-4 text-pwc-subBody text-pwc-gray-600 leading-relaxed">
              회계·재무·세무 분야에 특화된 Digital & AI 솔루션.
              <br />
              데이터 기반 의사결정으로 새로운 가치를 창출합니다.
            </p>
            <Link href="/request" className="pwc-btn-primary mt-6">
              소개자료 받기
            </Link>
          </div>

          {(["ai", "robotic", "managed-service"] as const).map((cat) => {
            const meta = categoryMeta[cat];
            return (
              <div key={cat}>
                <h4 className="text-pwc-label font-semibold text-pwc-black">
                  <Link
                    href={meta.href}
                    className="hover:text-pwc-primary-500"
                  >
                    {meta.title}
                  </Link>
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {getSolutionsByCategory(cat).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/solutions/${s.slug}`}
                        className="text-pwc-subBody text-pwc-gray-600 hover:text-pwc-primary-500"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-pwc-border pt-6 text-pwc-subBody text-pwc-gray-600">
          <Link href="/about" className="hover:text-pwc-primary-500">
            회사 소개
          </Link>
          <Link href="/case-studies" className="hover:text-pwc-primary-500">
            도입 사례
          </Link>
          <Link href="/contact" className="hover:text-pwc-primary-500">
            문의
          </Link>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-pwc-border pt-6 text-pwc-caption text-pwc-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AXN AI. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="hover:text-pwc-gray-600">
              개인정보처리방침
            </Link>
            <Link href="/terms" className="hover:text-pwc-gray-600">
              이용약관
            </Link>
            <Link href="/cookies" className="hover:text-pwc-gray-600">
              쿠키정책
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
