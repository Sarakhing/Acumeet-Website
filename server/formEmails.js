/**
 * The two emails sent when someone submits a sales form: a copy of their answers to the visitor,
 * and a notification to the team. The text is written here so the Power Automate flow only has to
 * send what it receives (one "Send an email" step each).
 */

/** Where form notifications go: sales forms to sales, the general contact form to info. */
const SALES_EMAIL = 'sales@acumeet.ai';
const INFO_EMAIL = 'info@acumeet.ai';

/** Microsoft Bookings page for demos. Keep in step with ROUTES.bookings in src/constants/routes.js. */
const BOOKINGS_URL =
  'https://bookings.cloud.microsoft/book/AcumeetAI1@snapnetsolutions.com/?ismsaljsauthenabled';

/**
 * Accepted forms. Titles and the booking link are fixed here, never taken from the request: the
 * visitor email goes to whatever address was typed, so it mustn't carry text or links chosen by
 * whoever calls the endpoint beyond their own answers.
 * `flow` names the setting that holds the form's own Power Automate URL; forms without one, or
 * whose setting is empty, use FORM_REQUEST_URL.
 */
export const FORMS = {
  'book-demo': {
    title: 'Demo request',
    team: SALES_EMAIL,
    bookingUrl: BOOKINGS_URL,
    flow: 'FORM_BOOK_DEMO_URL',
  },
  'enterprise-demo': {
    title: 'Enterprise demo request',
    team: SALES_EMAIL,
    bookingUrl: BOOKINGS_URL,
    flow: 'FORM_ENTERPRISE_DEMO_URL',
  },
  poc: { title: 'Proof of concept request', team: SALES_EMAIL, flow: 'FORM_POC_URL' },
  'contact-sales': { title: 'Sales enquiry', team: SALES_EMAIL },
  'contact-enterprise': { title: 'Enterprise enquiry', team: SALES_EMAIL },
  contact: { title: 'Website enquiry', team: INFO_EMAIL },
};

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (text) => text.replace(/[&<>"']/g, (c) => ESCAPES[c]);
const oneLine = (text) => text.replace(/\s+/g, ' ').trim();

const answersTable = (answers) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:20px 0">${answers
    .map(
      (a) =>
        `<tr><td style="padding:10px 12px 10px 0;border-top:1px solid #e7e7ee;color:#6b7080;width:38%;vertical-align:top">${esc(a.label)}</td><td style="padding:10px 0;border-top:1px solid #e7e7ee;vertical-align:top">${esc(a.value).replace(/\r?\n/g, '<br>')}</td></tr>`,
    )
    .join('')}</table>`;

const layout = (body) =>
  `<div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.6;color:#0b0b12;max-width:600px">${body}</div>`;

/** Returns { requester, team }, each { to, replyTo, subject, html }. */
export function formEmails({ form, name, firstName, email, organisation, page, answers }) {
  const { title, team, bookingUrl } = FORMS[form];
  const booking = bookingUrl
    ? `<p>If you haven’t picked a date and time yet, you can <a href="${bookingUrl}" style="color:#0060ff">choose one here</a>.</p>`
    : '';
  return {
    requester: {
      to: email,
      replyTo: team,
      subject: `We’ve received your ${title[0].toLowerCase()}${title.slice(1)}`,
      html: layout(
        `<p>Hi ${esc(firstName || name.split(' ')[0])},</p><p>Thanks for contacting Acumeet. We’ve received your details and our team will be in touch.</p>${booking}<p>Here’s a copy of what you sent us:</p>${answersTable(answers)}<p>Something to add or correct? Just reply to this email.</p><p>The Acumeet team</p>`,
      ),
    },
    team: {
      to: team,
      replyTo: email,
      subject: oneLine(`${title}: ${name}${organisation ? `, ${organisation}` : ''}`),
      html: layout(
        `<p><strong>${esc(name)}</strong> submitted a form on the website.</p>${answersTable(answers)}<p style="color:#6b7080;font-size:13px">Sent from ${esc(page)}.${bookingUrl ? ' They were then sent to the booking page. Any time they pick arrives separately from Microsoft Bookings.' : ''} Reply to this email to answer them directly.</p>`,
      ),
    },
  };
}
