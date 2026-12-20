import { EventDetailPage } from "@/features/events/components/EventDetailPage";
export const metadata = { title: "Event details" };
export default async function Page({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  return <EventDetailPage id={eventId} />;
}
