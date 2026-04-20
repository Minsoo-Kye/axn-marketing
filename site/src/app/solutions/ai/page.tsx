import type { Metadata } from "next";
import { CategoryLanding } from "@/components/CategoryLanding";
import { categoryMeta } from "@/lib/solutions";

export const metadata: Metadata = {
  title: `${categoryMeta.ai.title} | AXN AI`,
  description: categoryMeta.ai.description,
};

export default function AiSolutionsPage() {
  return <CategoryLanding category="ai" />;
}
