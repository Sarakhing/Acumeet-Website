// Vercel function: GET /api/wp?path=posts&… (see server/wordpress.js).
import { handleWordPress } from '../server/wordpress.js';

export function GET(request) {
  return handleWordPress(request, process.env);
}
