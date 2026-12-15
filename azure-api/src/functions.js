/**
 * Azure Static Web Apps version of the Vercel functions in /api: same URLs, same handlers.
 *
 * Azure uploads only this folder, so the deploy workflow copies /server into azure-api/server first
 * (gitignored). To run locally: cp -R server azure-api/server
 *
 * Env vars (Azure portal → Static Web App → Environment variables): SUPPORT_TICKET_URL,
 * TICKET_STATUS_URL, FORM_BOOK_DEMO_URL, FORM_ENTERPRISE_DEMO_URL, FORM_POC_URL,
 * FORM_CONTACT_SALES_URL, FORM_CONTACT_ENTERPRISE_URL, FORM_REQUEST_URL, and optionally WP_API_URL.
 */
import { app } from '@azure/functions';
import { handleFormRequest, handleTicket, handleTicketStatus } from '../server/support.js';
import { handleWordPress } from '../server/wordpress.js';

/** Registers a web-standard (Request → Response) handler as an Azure function. */
function route(name, path, method, handler) {
  app.http(name, {
    route: path,
    methods: [method],
    authLevel: 'anonymous',
    handler: async (request) => {
      const res = await handler(request, process.env);
      return {
        status: res.status,
        headers: Object.fromEntries(res.headers),
        body: await res.text(),
      };
    },
  });
}

route('wp', 'wp', 'GET', handleWordPress);
route('formRequest', 'form-request', 'POST', handleFormRequest);
route('supportTicket', 'support/ticket', 'POST', handleTicket);
route('supportTicketStatus', 'support/ticket-status', 'POST', handleTicketStatus);
