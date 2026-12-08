// Vercel function: POST /api/support/ticket (see server/support.js).
import { handleTicket } from '../../server/support.js';

export function POST(request) {
  return handleTicket(request, process.env);
}
