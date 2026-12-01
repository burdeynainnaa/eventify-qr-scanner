import type { VerifyTicketResponse } from "./types";

const BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api"
).replace(/\/+$/, "");

export async function verifyTicketToken(
  token: string,
  accessToken: string
): Promise<VerifyTicketResponse> {
  const response = await fetch(`${BASE_URL}/tickets/verify/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ token }),
  });

  const data = (await response.json().catch(() => ({}))) as Partial<VerifyTicketResponse> & {
    error?: string;
    detail?: string;
  };

  if (!response.ok) {
    return {
      status: data.status || "INVALID",
      message:
        data.error ||
        data.detail ||
        data.message ||
        `Помилка сервера (${response.status})`,
    };
  }

  return {
    status: data.status || "INVALID",
    message: data.message,
    event_title: data.event_title,
    ticket_code: data.ticket_code,
    seat: data.seat ?? null,
    used_at: data.used_at ?? null,
  };
}