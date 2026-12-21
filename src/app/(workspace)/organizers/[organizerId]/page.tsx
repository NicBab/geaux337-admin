import { ApplicationDetail } from "@/features/organizers/components/ApplicationDetail";
export const metadata = { title: "Organizer details" };
export default async function Page({
  params,
}: {
  params: Promise<{ organizerId: string }>;
}) {
  const { organizerId } = await params;
  return <ApplicationDetail id={organizerId} />;
}
