"use server";

import fs from "node:fs/promises";
import path from "node:path";

export type RequestPayload = {
  name: string;
  company: string;
  email: string;
  phone?: string;
  role?: string;
  solutions: string[];
  message?: string;
  consent: boolean;
};

export type ActionResult =
  | { ok: true }
  | { ok: false; error: string };

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function submitRequest(
  payload: RequestPayload
): Promise<ActionResult> {
  // --- Basic validation ---
  if (!payload.name?.trim()) return { ok: false, error: "이름을 입력해주세요." };
  if (!payload.company?.trim())
    return { ok: false, error: "회사명을 입력해주세요." };
  if (!payload.email?.trim() || !isValidEmail(payload.email))
    return { ok: false, error: "올바른 이메일 주소를 입력해주세요." };
  if (!payload.consent)
    return { ok: false, error: "개인정보 수집·이용에 동의해주세요." };

  const submission = {
    ...payload,
    submittedAt: new Date().toISOString(),
  };

  // --- 1) Save locally for now (swap to Resend / DB later) ---
  try {
    const dir = path.join(process.cwd(), ".data");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, "requests.jsonl");
    await fs.appendFile(file, JSON.stringify(submission) + "\n", "utf8");
  } catch (err) {
    console.error("[submitRequest] file write failed:", err);
  }

  // --- 2) Email delivery (Resend integration placeholder) ---
  // When RESEND_API_KEY is set, uncomment and install: npm i resend
  //
  // if (process.env.RESEND_API_KEY) {
  //   const { Resend } = await import("resend");
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: "AXN AI <noreply@your-domain.com>",
  //     to: process.env.LEAD_NOTIFY_EMAIL ?? "sales@your-domain.com",
  //     subject: `[AXN 소개자료 요청] ${submission.company} / ${submission.name}`,
  //     text: JSON.stringify(submission, null, 2),
  //   });
  // }

  console.log("[AXN Lead] New request received:", submission);

  return { ok: true };
}
