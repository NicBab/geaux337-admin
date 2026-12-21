import { TicketSalesPage } from "@/features/tickets/components/TicketSalesPage";
import { getTicketSalesCatalog } from "@/features/tickets/api/ticket-catalog";
export const metadata = { title: "Ticketing" };
export default async function Page() {
  return <TicketSalesPage catalog={await getTicketSalesCatalog()} />;
}
