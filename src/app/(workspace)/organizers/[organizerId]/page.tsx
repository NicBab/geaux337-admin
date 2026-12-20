import { OrganizerDetailPage } from "@/features/organizers/components/OrganizerDetailPage";
export const metadata = { title: "Organizer details" };
export default async function Page({
  params,
}: {
  params: Promise<{ organizerId: string }>;
}) {
  const { organizerId } = await params;
  return <OrganizerDetailPage id={organizerId} />;
}
