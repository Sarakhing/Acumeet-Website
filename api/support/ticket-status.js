// Vercel function: POST /api/support/ticket-status (see server/support.js).
import { handleTicketStatus } from '../../server/support.js';

export function POST(request) {
  return handleTicketStatus(request, process.env);
}
