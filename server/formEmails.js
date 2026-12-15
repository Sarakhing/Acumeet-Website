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
  'contact-sales': { title: 'Sales enquiry', team: SALES_EMAIL, flow: 'FORM_CONTACT_SALES_URL' },
  'contact-enterprise': {
    title: 'Enterprise enquiry',
    team: SALES_EMAIL,
    flow: 'FORM_CONTACT_ENTERPRISE_URL',
  },
  contact: { title: 'Website enquiry', team: INFO_EMAIL },
};

/**
 * Email layout, following the product email designs (E·01–E·03): grey page, white rounded cards,
 * the Acumeet logo above a dark animated header, small mono labels, blue pill buttons.
 * Tables and inline styles only, so it holds up in Outlook and Gmail. Images are served from the
 * live site (public/email/); Outlook desktop shows only the GIF's first frame, a plain dark panel.
 */
const SITE = 'https://acumeet.ai';
const LINKS = {
  help: `${SITE}/help-center`,
  privacy: `${SITE}/legal/privacy-policy`,
  terms: `${SITE}/legal/terms`,
};
const ADDRESS =
  'Acumeet AI Technologies Limited · 1 Bosun Adekoya Street, Oniru, Lekki Phase 1, Lagos State, Nigeria';

const C = {
  page: '#F2F3F6',
  card: '#FFFFFF',
  line: '#E6E8EE',
  soft: '#F7F8FA',
  ink: '#0B0B12',
  body: '#4A4F5C',
  muted: '#8A8F9C',
  blue: '#0060FF',
  blueSoft: '#EAF1FF',
};
const SANS = "Geist,'Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "'Geist Mono','SFMono-Regular',Menlo,Consolas,monospace";

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ESCAPES[c]);
const oneLine = (text) => text.replace(/\s+/g, ' ').trim();
const lower = (title) => `${title[0].toLowerCase()}${title.slice(1)}`;

const label = (text) =>
  `<div style="font-family:${MONO};font-size:11px;line-height:16px;letter-spacing:1.2px;text-transform:uppercase;color:${C.muted}">${esc(text)}</div>`;

const button = (href, text, primary = true) =>
  `<a href="${esc(href)}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:${primary ? C.blue : C.blueSoft};color:${primary ? '#FFFFFF' : C.blue};font-family:${SANS};font-size:15px;line-height:20px;font-weight:500;text-decoration:none">${esc(text)}</a>`;

const card = (inner, extra = '') =>
  `<tr><td style="padding:0 0 16px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;background:${C.card};border:1px solid ${C.line};border-radius:12px;${extra}"><tr><td style="padding:28px 24px">${inner}</td></tr></table></td></tr>`;

const p = (html, style = '') =>
  `<p style="margin:0 0 14px;font-family:${SANS};font-size:15px;line-height:24px;color:${C.body};${style}">${html}</p>`;

/** The visitor's answers as soft rows, one label and value each. */
const answerRows = (answers) =>
  answers
    .filter((a) => a.value)
    .map(
      (a) =>
        `<tr><td style="padding:0 0 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;background:${C.soft};border:1px solid ${C.line};border-radius:10px"><tr><td style="padding:12px 16px"><div style="font-family:${SANS};font-size:13px;line-height:18px;color:${C.muted}">${esc(a.label)}</div><div style="padding-top:2px;font-family:${SANS};font-size:15px;line-height:22px;color:${C.ink}">${esc(a.value).replace(/\r?\n/g, '<br>')}</div></td></tr></table></td></tr>`,
    )
    .join('');

const answersCard = (heading, answers) =>
  card(
    `<div style="padding-bottom:16px;font-family:${SANS};font-size:17px;line-height:24px;font-weight:500;color:${C.ink}">${esc(heading)}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${answerRows(answers)}</table>`,
  );

/** Initials in a circle, standing in for the avatar in the designs. */
const initials = (name) =>
  esc(
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || 'A',
  );

const person = (name, email, action) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px"><tr><td style="width:36px;height:36px;border-radius:18px;background:${C.blueSoft};color:${C.blue};font-family:${SANS};font-size:13px;font-weight:600;text-align:center;vertical-align:middle">${initials(name)}</td><td style="padding-left:12px;font-family:${SANS};font-size:14px;line-height:20px;color:${C.body}"><strong style="font-weight:500;color:${C.ink}">${esc(name)}</strong> ${esc(action)}<br><span style="color:${C.muted}">${esc(email)}</span></td></tr></table>`;

const footer = `<tr><td style="padding:16px 24px 40px;text-align:center;font-family:${SANS}">
<p style="margin:0 0 14px;font-size:13px;line-height:20px;color:${C.body}">We’re excited to be part of your journey. If you have questions, check out our <a href="${LINKS.help}" style="color:${C.blue}">Help Center</a>.</p>
<p style="margin:0 0 14px;font-size:13px;line-height:20px"><a href="${LINKS.privacy}" style="color:${C.ink};text-decoration:none">Privacy Policy</a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="${LINKS.terms}" style="color:${C.ink};text-decoration:none">Terms of Service</a></p>
<p style="margin:0 0 10px;font-size:12px;line-height:18px;color:${C.muted}">Powered by <a href="${SITE}" style="color:${C.body};text-decoration:none">acumeet.ai</a></p>
<p style="margin:0;font-size:11px;line-height:16px;color:${C.muted}">${ADDRESS}</p></td></tr>`;

/**
 * The whole email. `preview` is the hidden line inboxes show under the subject; `hero` adds the
 * animated header to the first card.
 */
const layout = ({ preview, tag, hero, cards }) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>Acumeet</title></head>
<body style="margin:0;padding:0;background:${C.page}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page}">${esc(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page}"><tr><td align="center" style="padding:32px 12px 0">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px">
<tr><td style="padding:0 4px 20px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td><a href="${SITE}"><img src="${SITE}/email/logo.png" width="114" height="32" alt="Acumeet" style="display:block;border:0"></a></td>
<td align="right">${label(tag)}</td></tr></table></td></tr>
${hero ? `<tr><td style="padding:0"><img src="${SITE}/email/header.gif" width="600" alt="" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:12px 12px 0 0;background:#0E1330"></td></tr>` : ''}
${cards.join('\n')}
${footer}
</table></td></tr></table></body></html>`;

/** "Tue, Dec 15, 2026", in Lagos time so it matches the team's day. */
const day = (iso) =>
  new Date(iso).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Africa/Lagos',
  });
const dayAndTime = (iso) =>
  `${day(iso)} · ${new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Lagos' })} WAT`;

/** Returns { requester, team }, each { to, replyTo, subject, html }. */
export function formEmails({ form, name, firstName, email, organisation, page, answers, submittedAt }) {
  const { title, team, bookingUrl } = FORMS[form];
  const when = submittedAt ?? new Date().toISOString();
  const first = firstName || name.split(' ')[0];

  const requesterTop = card(
    `${label(title)}<div style="padding:10px 0 6px;font-family:${SANS};font-size:14px;line-height:20px;color:${C.body}">${day(when)}</div>
<h1 style="margin:0 0 14px;font-family:${SANS};font-size:26px;line-height:34px;font-weight:500;color:${C.ink}">Thanks, ${esc(first)}. We’ve received your ${esc(lower(title))}.</h1>
${p('Our team will review your details and be in touch soon.')}
${bookingUrl ? `${p('If you haven’t picked a date and time yet, choose one now and we’ll prepare the demo around what you told us.')}<div style="padding-top:6px">${button(bookingUrl, 'Choose a time')}</div>` : `<div style="padding-top:6px">${button(SITE, 'Explore Acumeet', false)}</div>`}`,
    'border-top:0;border-radius:0 0 12px 12px',
  );

  const teamTop = card(
    `${label(`New ${lower(title)}`)}<div style="padding:10px 0 6px;font-family:${SANS};font-size:14px;line-height:20px;color:${C.body}">${dayAndTime(when)}</div>
<h1 style="margin:0 0 18px;font-family:${SANS};font-size:26px;line-height:34px;font-weight:500;color:${C.ink}">${esc(name)}${organisation ? `, ${esc(organisation)}` : ''}</h1>
${person(name, email, 'submitted a form on the website')}
${button(`mailto:${email}`, `Reply to ${first}`)}`,
  );

  return {
    requester: {
      to: email,
      replyTo: team,
      subject: `We’ve received your ${lower(title)}`,
      html: layout({
        preview: 'Thanks for contacting Acumeet. Here’s a copy of what you sent us.',
        tag: title,
        hero: true,
        cards: [
          requesterTop,
          answersCard('What you sent us', answers),
          card(
            `${p('Something to add or correct? Just reply to this email.')}${p('Best regards,<br>The Acumeet team', 'margin:0')}`,
          ),
        ],
      }),
    },
    team: {
      to: team,
      replyTo: email,
      subject: oneLine(`${title}: ${name}${organisation ? `, ${organisation}` : ''}`),
      html: layout({
        preview: `${name} submitted the ${lower(title)} form.`,
        tag: `New ${lower(title)}`,
        hero: false,
        cards: [
          teamTop,
          answersCard('Their answers', answers),
          card(
            p(
              `Sent from ${esc(page)}.${bookingUrl ? ' They were then sent to the booking page. Any time they pick arrives separately from Microsoft Bookings.' : ''} Reply to this email to answer them directly.`,
              `margin:0;font-size:13px;line-height:20px;color:${C.muted}`,
            ),
          ),
        ],
      }),
    },
  };
}
