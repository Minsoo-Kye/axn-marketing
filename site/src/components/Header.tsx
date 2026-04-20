"use client";

import Link from "next/link";
import { useState } from "react";
import { PwcLogo } from "./PwcLogo";

const nav = [
  { label: "AI Solutions", href: "/solutions/ai" },
  { label: "Robotic", href: "/solutions/robotic" },
  { label: "Managed Service", href: "/solutions/managed-service" },
  { label: "도입 사례", href: "/case-studies" },
  { label: "회사 소개", href: "/about" },
  { label: "문의", href: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-pwc-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="pwc-container flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-80"
          aria-label="Digital Finance Portal 홈으로 이동"
        >
          <PwcLogo height={60} width={150} />
          <span className="h-7 w-px bg-pwc-gray-300" aria-hidden />
          <span className="text-pwc-subTitle1 font-semibold tracking-tight text-pwc-black">
            Digital Finance Portal
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-pwc-body text-pwc-gray-600 transition-colors hover:text-pwc-primary-500"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="메뉴 열기"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded hover:bg-pwc-gray-100"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-pwc-border bg-white">
          <div className="pwc-container flex flex-col py-4 gap-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-pwc-body text-pwc-gray-600 hover:text-pwc-primary-500"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/request"
              onClick={() => setOpen(false)}
              className="pwc-btn-primary mt-2"
            >
              소개자료 받기
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
