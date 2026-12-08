// Vercel function: POST /api/form-request (see server/support.js).
import { handleFormRequest } from '../server/support.js';

export function POST(request) {
  return handleFormRequest(request, process.env);
}
