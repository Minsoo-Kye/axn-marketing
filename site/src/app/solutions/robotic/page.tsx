import type { Metadata } from "next";
import { CategoryLanding } from "@/components/CategoryLanding";
import { categoryMeta } from "@/lib/solutions";

export const metadata: Metadata = {
  title: `${categoryMeta.robotic.title} | AXN AI`,
  description: categoryMeta.robotic.description,
};

export default function RoboticPage() {
  return <CategoryLanding category="robotic" />;
}
