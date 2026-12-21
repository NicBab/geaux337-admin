export type TicketSalesRecord = {
  id: string;
  eventTitle: string;
  organizerName: string;
  capacity: number;
  sold: number;
  checkedIn: number;
  refunded: number;
  salesCents: number;
  refundedCents: number;
  platformFeeCents: number;
};
