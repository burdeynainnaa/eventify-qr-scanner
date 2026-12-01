export type VerifyStatus = "VALID" | "ALREADY_USED" | "INVALID";

export interface SeatInfo {
  sector?: string | null;
  row?: number | null;
  number?: number | null;
  category?: string | null;
}

export interface VerifyTicketResponse {
  status: VerifyStatus;
  message?: string;
  event_title?: string;
  ticket_code?: string;
  seat?: SeatInfo | null;
  used_at?: string | null;
}