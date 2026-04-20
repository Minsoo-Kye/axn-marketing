import type { Metadata } from "next";
import { CategoryLanding } from "@/components/CategoryLanding";
import { categoryMeta } from "@/lib/solutions";

export const metadata: Metadata = {
  title: `${categoryMeta["managed-service"].title} | AXN AI`,
  description: categoryMeta["managed-service"].description,
};

export default function ManagedServicePage() {
  return <CategoryLanding category="managed-service" />;
}
