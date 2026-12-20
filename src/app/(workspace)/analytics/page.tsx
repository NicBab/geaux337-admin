import { AnalyticsPage } from "@/features/analytics/components/AnalyticsPage";
import { getAnalyticsCatalog } from "@/features/analytics/api/analytics-catalog";
export const metadata = { title: "Analytics" };
export default async function Page() {
  return <AnalyticsPage catalog={await getAnalyticsCatalog()} />;
}
