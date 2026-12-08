// Vercel function: POST /api/demo-request (see server/support.js).
import { handleDemoRequest } from '../server/support.js';

export function POST(request) {
  return handleDemoRequest(request, process.env);
}
