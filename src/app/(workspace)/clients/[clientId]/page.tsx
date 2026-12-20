import { ClientDetailPage } from "@/features/clients/components/ClientDetailPage";
export const metadata = { title: "Client details" };
export default async function Page({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = await params;
  return <ClientDetailPage id={clientId} />;
}
