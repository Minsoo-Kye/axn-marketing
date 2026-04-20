"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  categoryMeta,
  getSolutionsByCategory,
  type Category,
} from "@/lib/solutions";

const formCategories: Category[] = ["ai", "robotic", "managed-service"];
import { submitRequest } from "./actions";

export function RequestForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("solution");

  const [selected, setSelected] = useState<string[]>(
    preselected ? [preselected] : []
  );
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  function toggleSolution(slug: string) {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const data = new FormData(e.currentTarget);
    const result = await submitRequest({
      name: String(data.get("name") ?? ""),
      company: String(data.get("company") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      role: String(data.get("role") ?? ""),
      solutions: selected,
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
    });

    setPending(false);
    if (result.ok) {
      setDone(true);
    } else {
      setError(result.error);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-pwc-border bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pwc-primary-100 text-pwc-primary-500">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="mt-6 text-pwc-title3 font-bold">
          요청이 접수되었습니다
        </h2>
        <p className="mt-3 text-pwc-body text-pwc-gray-600">
          입력하신 이메일로 소개자료를 발송해드렸습니다.
          <br />
          담당 컨설턴트가 1영업일 내 연락드리겠습니다.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="pwc-btn-secondary">
            홈으로
          </Link>
          <Link href="/#solutions" className="pwc-btn-primary">
            다른 솔루션 보기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-pwc-border bg-white p-8 shadow-sm md:p-10"
    >
      {/* Row 1 */}
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="이름" required>
          <input
            type="text"
            name="name"
            required
            placeholder="홍길동"
            className="pwc-input"
          />
        </Field>
        <Field label="회사명" required>
          <input
            type="text"
            name="company"
            required
            placeholder="(주)회사명"
            className="pwc-input"
          />
        </Field>
      </div>

      {/* Row 2 */}
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <Field label="업무 이메일" required>
          <input
            type="email"
            name="email"
            required
            placeholder="name@company.com"
            className="pwc-input"
          />
        </Field>
        <Field label="연락처">
          <input
            type="tel"
            name="phone"
            placeholder="010-0000-0000"
            className="pwc-input"
          />
        </Field>
      </div>

      {/* Row 3 */}
      <div className="mt-5">
        <Field label="직책/부서">
          <input
            type="text"
            name="role"
            placeholder="예: 재무팀장 / 회계팀 과장"
            className="pwc-input"
          />
        </Field>
      </div>

      {/* Solutions of interest — grouped by category */}
      <div className="mt-7">
        <label className="text-pwc-label font-semibold text-pwc-black">
          관심 있는 솔루션{" "}
          <span className="text-pwc-caption font-normal text-pwc-gray-500">
            (복수 선택 가능)
          </span>
        </label>
        <div className="mt-4 space-y-5">
          {formCategories.map((cat) => {
            const meta = categoryMeta[cat];
            const items = getSolutionsByCategory(cat);
            return (
              <div
                key={cat}
                className="rounded-lg border border-pwc-border bg-pwc-bg-gray p-4"
              >
                <p className="text-pwc-caption font-semibold uppercase tracking-wider text-pwc-primary-500">
                  {meta.title}
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {items.map((s) => {
                    const on = selected.includes(s.slug);
                    return (
                      <button
                        type="button"
                        key={s.slug}
                        onClick={() => toggleSolution(s.slug)}
                        className={`flex items-center justify-between rounded-lg border px-4 py-3 text-left transition-all ${
                          on
                            ? "border-pwc-primary-400 bg-pwc-primary-100 text-pwc-primary-500"
                            : "border-pwc-border bg-white hover:border-pwc-primary-300"
                        }`}
                      >
                        <span className="text-pwc-label font-medium">
                          {s.name}
                        </span>
                        <span
                          className={`flex h-5 w-5 flex-none items-center justify-center rounded border ${
                            on
                              ? "border-pwc-primary-400 bg-pwc-primary-400 text-white"
                              : "border-pwc-border bg-white"
                          }`}
                        >
                          {on && (
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Message */}
      <div className="mt-7">
        <Field label="문의 내용">
          <textarea
            name="message"
            rows={4}
            placeholder="도입 목적이나 궁금한 점을 자유롭게 적어주세요."
            className="pwc-input resize-none"
          />
        </Field>
      </div>

      {/* Consent */}
      <div className="mt-6 rounded-lg border border-pwc-border bg-pwc-bg-gray p-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-1 h-4 w-4 rounded border-pwc-border accent-pwc-primary-400"
          />
          <span className="text-pwc-subBody text-pwc-gray-600 leading-relaxed">
            <span className="font-semibold text-pwc-black">
              개인정보 수집·이용에 동의합니다
            </span>{" "}
            (필수)
            <br />
            수집 항목: 이름, 회사, 이메일, 연락처, 직책 / 이용 목적: 소개자료
            발송 및 컨설팅 안내 / 보유 기간: 3년
          </span>
        </label>
      </div>

      {error && (
        <div className="mt-5 rounded-lg border border-pwc-danger-bg bg-pwc-danger-bg/50 px-4 py-3 text-pwc-danger-text">
          <p className="text-pwc-label font-medium">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="pwc-btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "전송 중..." : "소개자료 요청하기"}
      </button>

      <p className="mt-4 text-center text-pwc-caption text-pwc-gray-500">
        📧 입력하신 이메일로 즉시 자료를 발송해드립니다
      </p>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-pwc-label font-semibold text-pwc-black">
        {label}
        {required && <span className="ml-1 text-pwc-primary-500">*</span>}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
