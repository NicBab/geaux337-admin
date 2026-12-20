import { EventListPage } from "@/features/events/components/EventListPage";
export const metadata = { title: "Events" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ organizer?: string | string[] }>;
}) {
  const { organizer } = await searchParams;
  const initialSearch = typeof organizer === "string" ? organizer : "";
  return <EventListPage key={initialSearch} initialSearch={initialSearch} />;
}
