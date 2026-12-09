/**
 * Help Center articles (Figma "15 · Help Center — Articles", 408:67128). One page each at
 * /help-center/{collection}/{article}. Body blocks, in order:
 *   '## Heading'                     section heading (also listed under "On this page")
 *   'Text'                           paragraph
 *   { steps: [...] }                 numbered steps
 *   { note: '...' }                  blue info note
 *   { media: 'app.acumeet.ai/…', caption }   walkthrough GIF in a browser window (assets/images/help-center)
 *   { code: [...], label?, caption } code sample in a terminal window
 * `related` lists article titles; those with a page link to it.
 */
const M = (media, caption) => ({ media, caption: `Walkthrough · ${caption}` });

export const ARTICLES = [
  /* ---------------------------------------------------------------- Getting started */
  {
    collection: 'getting-started',
    title: 'Connect your calendar and set your preferences',
    lead: 'Connect Google Calendar or Outlook so Acumeet can join your meetings, then choose which meetings it joins and who gets the notes.',
    updated: '8 Dec 2026',
    minutes: 4,
    body: [
      '## Connect your calendar',
      {
        steps: [
          'Choose Google Calendar or Outlook Calendar.',
          'Sign in to that account and allow Acumeet access.',
          'Back in Acumeet, a tick appears next to the calendar you connected.',
        ],
      },
      {
        note: 'Acumeet only reads your calendar events to find meetings. It never edits or shares your events.',
      },
      M('app.acumeet.ai/onboarding/calendar', 'Connect your calendar and set your preferences'),
      '## Choose which meetings Acumeet joins',
      'Under Acumeet will join, pick All meetings in my calendar, Meetings where I am the host, or Meetings I manually select.',
      'Under And share notes with, choose All attendees, Members of your workspace, or Keep meeting private.',
      '## Personalise your experience',
      'Last, tell Acumeet which department you work in and your role, for example Product/Design as an Individual Contributor. This helps tailor your summaries and suggestions. Select Continue and you’re ready for your first meeting.',
    ],
    related: [
      'Create your Acumeet account',
      'Sign in to Acumeet',
      'Why Acumeet needs calendar access',
    ],
  },

  /* ---------------------------------------------------------------- Meetings and capture */
  {
    collection: 'meetings-and-capture',
    title: 'Find your upcoming and past meetings',
    lead: 'The Meetings page lists every meeting on your connected calendars, with who’s attending, when it is and whether Acumeet will join.',
    updated: '8 Dec 2026',
    minutes: 3,
    body: [
      '## Browse your meetings',
      'Select Meetings in the sidebar. Use the All, Upcoming and Past tabs to switch views. Each row shows the meeting name, its sensitivity tag (such as Internal or Confidential), the organiser, the date and time, and how long it runs.',
      M('app.acumeet.ai/meetings', 'Find your upcoming and past meetings'),
      '## Filter the list',
      'Use All Sources to show meetings from one platform, such as Microsoft Teams or Google Calendar. Use Date to narrow the list to a time range, and Sensitivity to find meetings with a particular tag.',
      '## Schedule a new meeting',
      {
        steps: [
          'Select Schedule New Meeting.',
          'Add a title, time and attendees.',
          'Save it. Acumeet adds it to your calendar and joins when it starts.',
        ],
      },
    ],
    related: [
      'Choose which meetings Acumeet joins',
      'Add Acumeet to a meeting that has already started',
      'Upload a recording',
    ],
  },
  {
    collection: 'meetings-and-capture',
    title: 'Choose which meetings Acumeet joins',
    lead: 'Turn Acumeet on or off for any meeting from the Meetings list or from the meeting’s details.',
    updated: '8 Dec 2026',
    minutes: 3,
    body: [
      '## Turn Acumeet on for one meeting',
      'On the Meetings page, use the Add Acumeet toggle on any row. Blue means Acumeet will join. You can also select a meeting to open its details and use the toggle at the top.',
      M('app.acumeet.ai/meetings/upcoming', 'Choose which meetings Acumeet joins'),
      '## What Flexible means',
      'Turn on Flexible for meetings that might move. Acumeet keeps an eye on the calendar event and joins at the new time if it changes.',
      '## Change your default',
      'To change which meetings Acumeet joins automatically, go to Settings › Meetings › Meeting Preferences and choose an option under Automatically join my meetings.',
      {
        note: 'Meetings with Add Acumeet turned off aren’t recorded and don’t use any minutes.',
      },
    ],
    related: [
      'Find your upcoming and past meetings',
      'Add Acumeet to a meeting that has already started',
      'Upload a recording',
    ],
  },

  /* ---------------------------------------------------------------- Transcripts and summaries */
  {
    collection: 'transcripts-and-summaries',
    title: 'Search, copy and download a transcript',
    lead: 'The Transcript tab shows who said what and when, with keywords and each speaker’s share of the conversation at the top.',
    updated: '8 Dec 2026',
    minutes: 3,
    body: [
      '## Find what was said',
      'Open a report and select Transcript. Type in Search to find a word or phrase, or select one of the Keywords Acumeet picked out, such as vendor or onboarding.',
      M('app.acumeet.ai/reports/transcript', 'Search, copy and download a transcript'),
      '## See who spoke',
      'Speakers shows each person’s share of the conversation. Every line has the speaker’s name and a timestamp, so you can find the exact moment in the recording.',
      '## Copy, edit or download',
      'Use the icons above the transcript to copy it, edit it to fix a name or word, or download it.',
      {
        note: 'If you can’t download, your admin may have turned it off in Settings › Meetings › Data Export & Downloads.',
      },
    ],
    related: [
      'Read your meeting summary',
      'Jump to key moments with highlights',
      'Change your report language',
    ],
  },
  {
    collection: 'transcripts-and-summaries',
    title: 'Jump to key moments with highlights',
    lead: 'Highlights pulls out action items, questions, key insights and friction points, so you don’t have to read the whole transcript.',
    updated: '8 Dec 2026',
    minutes: 3,
    body: [
      '## Open highlights',
      'In a report, select Highlights. Each highlight shows who said it, when, and short tags such as Task or Deadline.',
      M('app.acumeet.ai/reports/highlights', 'Jump to key moments with highlights'),
      '## Filter highlights',
      'Choose All, Action Item, Question, Key Insights or Friction point to narrow the list, or search highlights by keyword.',
      '## Ask about this meeting',
      'The Atlas panel beside every report answers questions about that meeting only. Pick a suggested question or ask your own, for example “Summarise Ruth’s KPI updates in 2 lines.”',
    ],
    related: [
      'Read your meeting summary',
      'Search, copy and download a transcript',
      'Change your report language',
    ],
  },

  /* ---------------------------------------------------------------- Atlas */
  {
    collection: 'advanced-features',
    title: 'Get more from Atlas answers',
    lead: 'Atlas answers with clear breakdowns and suggests what to ask next.',
    updated: '8 Dec 2026',
    minutes: 2,
    body: [
      '## Read the answer',
      'Atlas lays out answers with totals, breakdowns and a short insight. Ask “How much time did I spend in meetings this week?” and you’ll get your total meeting time, how it compares with last week, a day-by-day breakdown and a split by meeting type.',
      M('app.acumeet.ai/atlas', 'Get more from Atlas answers'),
      '## Keep going',
      'Select a follow-up suggestion under the answer, such as Show all my action items, or type a new question. Atlas remembers the conversation, so you can ask follow-ups naturally.',
      '## Copy and rate answers',
      'Use the icons under an answer to copy it or tell us whether it helped. Select + in the side panel to start a new conversation.',
    ],
    related: [
      'Ask Atlas about your meetings',
      'Ask Atlas about a single meeting',
      'Write a follow-up email with Atlas',
    ],
  },
  {
    collection: 'advanced-features',
    title: 'Ask Atlas about a single meeting',
    lead: 'Every report has its own Atlas panel that only looks at that meeting.',
    updated: '8 Dec 2026',
    minutes: 2,
    body: [
      '## Open the panel',
      'Open any report. Atlas appears on the right and suggests questions based on that meeting.',
      M('app.acumeet.ai/reports/summary', 'The Atlas panel inside a report'),
      '## What to ask',
      'Ask for a quick recap, what someone said about a topic, the decisions made, or a draft follow-up. For example: “Generate a follow-up email to George about the ERP sync audit.”',
      '## During a live meeting',
      'While a meeting is in progress, Atlas sits beside the live transcript, so you can catch up on anything you missed without interrupting.',
    ],
    related: [
      'Ask Atlas about your meetings',
      'Get more from Atlas answers',
      'Write a follow-up email with Atlas',
    ],
  },

  /* ---------------------------------------------------------------- Action items and analytics */
  {
    collection: 'action-items-and-analytics',
    title: 'Review and assign action items',
    lead: 'Acumeet turns commitments made in a meeting into tasks with an owner, due date and priority.',
    updated: '8 Dec 2026',
    minutes: 3,
    body: [
      '## Open an action item',
      'Go to Home › Tasks, or to Action Items in the sidebar, and select a task. You’ll see its description, including the moment in the meeting it came from, and an activity log.',
      M('app.acumeet.ai/home/tasks', 'Review and assign action items'),
      '## Update the details',
      'Under Properties, set the Status, Owner, Users Assigned, Due Date and Priority. Changes save straight away and appear in the activity log.',
      '## Sync to your work apps',
      'Select Sync tasks to your work apps to send the task to a connected tool such as Jira or Asana. Active Sync shows where the task lives.',
      { note: 'Add your own task to any meeting with New Task.' },
    ],
    related: ['Understand meeting analytics', 'See team analytics', 'Add a task to a meeting'],
  },
  {
    collection: 'action-items-and-analytics',
    title: 'Understand meeting analytics',
    lead: 'The Analytics tab in each report shows participation, talk time, sentiment and tone.',
    updated: '8 Dec 2026',
    minutes: 3,
    body: [
      '## Participation and talk time',
      'Open a report and select Analytics. Participation shows when each person spoke and their share of talk time. Select the play button next to a name to hear them.',
      M('app.acumeet.ai/reports/analytics', 'Understand meeting analytics'),
      '## Sentiment and tone',
      'The chart tracks Quality Score, Engagement and Sentiment through the meeting, so you can see where energy dipped or a discussion got tense.',
      '## Risk and compliance',
      'Risk and Compliance marks the moments where sensitive information came up for each speaker, so reviewers can find them quickly.',
    ],
    related: ['Review and assign action items', 'See team analytics', 'Add a task to a meeting'],
  },
  {
    collection: 'action-items-and-analytics',
    title: 'See team analytics',
    lead: 'Team analytics show meeting trends across your whole workspace.',
    updated: '8 Dec 2026',
    minutes: 3,
    body: [
      '## Open team analytics',
      'Go to Team and select Analytics. Filter by type, user group and date range, such as the last 30 days.',
      M('app.acumeet.ai/team/analytics', 'See team analytics'),
      '## What you’ll see',
      'Totals for number of meetings, average meeting duration and talk time vs listen time, a meeting heatmap of your busiest hours, sentiment distribution and cross-team topic trends.',
      '## Top performing members',
      'The table at the bottom ranks members by number of meetings, score and sentiment.',
      {
        note: 'Who can see team analytics depends on their role. See Set roles and report access.',
      },
    ],
    related: [
      'Review and assign action items',
      'Understand meeting analytics',
      'Add a task to a meeting',
    ],
  },

  /* ---------------------------------------------------------------- Integrations */

  /* ---------------------------------------------------------------- Administration */
  {
    collection: 'teams-and-workspaces',
    title: 'Automate meetings with the Rules Engine',
    lead: 'Rules route meetings to projects, share recaps and apply tags, without anyone lifting a finger.',
    updated: '8 Dec 2026',
    minutes: 4,
    body: [
      '## How rules work',
      'Each rule has a trigger, such as Meeting processing complete, conditions that must match, and actions to take. Rules run in priority order and the first matching rule wins.',
      M('app.acumeet.ai/team/settings/rules', 'Automate meetings with the Rules Engine'),
      '## Create a rule',
      {
        steps: [
          'Go to Workspace Settings › Rules Engine.',
          'Select New Rule.',
          'Choose a trigger.',
          'Add conditions, such as Title contains “Interview”.',
          'Add actions, such as Add to project, Share with group or Send webhook, then save.',
        ],
      },
      '## Edit, reorder or pause',
      'Drag rules to change their order. Use Edit rule, Duplicate or Pause on any rule, and Activate rule to turn a paused one back on.',
      { note: 'The Rules Engine is available on Business plans and above.' },
    ],
    related: [
      'Invite teammates to your workspace',
      'Set roles and report access',
      'Create a workspace',
    ],
  },

  /* ---------------------------------------------------------------- Security and privacy */
  {
    collection: 'security-and-privacy',
    title: 'Turn on redaction and choose compliance packs',
    lead: 'Acumeet can find personal and financial details in your meetings and mask them automatically.',
    updated: '8 Dec 2026',
    minutes: 4,
    body: [
      '## Turn on redaction',
      {
        steps: [
          'Go to Settings › Redaction.',
          'Turn on Enable redaction to scan and redact all new transcripts.',
          'Turn on Human review if the meeting host should approve redactions first.',
        ],
      },
      M('app.acumeet.ai/settings/redaction', 'Turn on redaction and choose compliance packs'),
      '## Choose compliance packs',
      'Compliance packs tell Acumeet what to look for. Global Universal is on by default. Add packs for where you work, such as the Nigeria Pack, PCI DSS, GDPR, POPIA, Kenya DPA, Ghana DPA or HIPAA.',
      '## Fine-tune it',
      'Add project code names and other sensitive terms to the Custom Dictionary, or import them from a CSV. Set the Confidence threshold and Default Classification, and open the Audit Log for a full record.',
      { note: 'Redaction is available on Pro plans and above.' },
    ],
    related: [
      'Review redactions after a meeting',
      'Store recordings in your own cloud (BYOS)',
      'View the redaction audit log',
    ],
  },
  {
    collection: 'security-and-privacy',
    title: 'Review redactions after a meeting',
    lead: 'When a meeting ends, check what Acumeet found and decide what to redact.',
    updated: '8 Dec 2026',
    minutes: 4,
    body: [
      '## Start the review',
      'When a meeting ends, Acumeet asks you to review what it found. Select Continue to review each item, or Accept All to redact everything.',
      M('app.acumeet.ai/meetings/live', 'Reviewing redactions after a meeting'),
      '## Check each item',
      'The transcript is on the left and detected items are on the right, with their type, such as Persons Name, NIN or Bank Verification Number, and how confident the match is. Select Redact or Ignore for each one, or use Select All.',
      '## Save your changes',
      'Select Save Changes when you’re done. Redacted details are masked in the transcript, the summary and anything shared from the report.',
    ],
    related: [
      'Turn on redaction and choose compliance packs',
      'Store recordings in your own cloud (BYOS)',
      'View the redaction audit log',
    ],
  },
  {
    collection: 'security-and-privacy',
    title: 'Store recordings in your own cloud (BYOS)',
    lead: 'Bring your own storage so meeting recordings and transcripts are kept in your cloud account.',
    updated: '8 Dec 2026',
    minutes: 5,
    body: [
      '## Before you start',
      'BYOS is available on enterprise accounts. When it’s on, Acumeet writes recordings to your bucket, and you’re responsible for its availability and durability.',
      M('app.acumeet.ai/settings/data-storage', 'Setting up bring your own storage'),
      '## Set up BYOS',
      {
        steps: [
          'Go to Settings › Data & Storage and select Setup Private Storage.',
          'Turn on Use My Own Storage (BYOS) and select Continue.',
          'Choose Amazon S3, Google Cloud Storage or Azure Blob Storage.',
          'Configure access, then select Test & Save.',
        ],
      },
      '## Check it’s working',
      'Data & Storage shows BYOS Active with your provider, bucket, last upload and last health check. Select Run Health Check whenever you like.',
      {
        note: 'You can also encrypt meeting data with your own keys (BYOK) from AWS KMS, Google Cloud KMS or Azure Key Vault.',
      },
    ],
    related: [
      'Turn on redaction and choose compliance packs',
      'Review redactions after a meeting',
      'View the redaction audit log',
    ],
  },

  /* ---------------------------------------------------------------- Billing and plans */
  {
    collection: 'billing-and-plans',
    title: 'See your plan, usage and seats',
    lead: 'Plans and Billing shows your plan, when it renews, how much you’ve used and your payment details.',
    updated: '8 Dec 2026',
    minutes: 3,
    body: [
      '## Your plan',
      'Go to Settings › Plans and Billing. The top card shows your plan, its renewal date and your next charge. Select Change plan to upgrade or switch between monthly and yearly billing.',
      M('app.acumeet.ai/settings/billing', 'See your plan, usage and seats'),
      '## Usage',
      'Plan usage shows storage minutes used, upload minutes used and seats in use, with a note of what happens when you reach each limit.',
      '## Payments and history',
      'Manage payments shows the card on file. Billing History lists every invoice; select Invoice or Receipt to download a copy.',
    ],
    related: [
      'Buy more storage minutes',
      'Pay by invoice in Naira or US dollars',
      'Upgrade your plan',
    ],
  },
  {
    collection: 'billing-and-plans',
    title: 'Buy more storage minutes',
    lead: 'Top up your storage minutes with a one-off purchase. Extra minutes never expire.',
    updated: '8 Dec 2026',
    minutes: 2,
    body: [
      '## Top up',
      {
        steps: [
          'Go to Settings › Plans and Billing and select Buy more minutes.',
          'Choose 1,000, 5,000 or 10,000 extra minutes, or Other.',
          'Check the total and payment method, then select Continue to payment.',
        ],
      },
      M('app.acumeet.ai/settings/billing/minutes', 'Buy more storage minutes'),
      '## How top-ups work',
      'A top-up is added straight to your allowance. Extra minutes don’t expire or reset each month, and your plan and renewal date stay the same.',
      '## Running low',
      'Plans and Billing warns you when you’re close to your limit. Once storage is full, new meetings stop saving until you add minutes or upgrade.',
    ],
    related: [
      'See your plan, usage and seats',
      'Pay by invoice in Naira or US dollars',
      'Upgrade your plan',
    ],
  },
  {
    collection: 'billing-and-plans',
    title: 'Pay by invoice in Naira or US dollars',
    lead: 'Pay for Business, Enterprise and yearly plans by bank transfer instead of card.',
    updated: '8 Dec 2026',
    minutes: 4,
    body: [
      '## Who can pay by invoice',
      'Pay by Invoice is available on Business and Enterprise plans, and on any plan billed yearly.',
      M('app.acumeet.ai/settings/billing/invoices', 'Pay by invoice in Naira or US dollars'),
      '## Create an invoice',
      {
        steps: [
          'In Plans and Billing, select Change plan.',
          'Choose your plan, billing period and seats.',
          'Under Select payment method, choose Pay by Invoice and pick NGN or USD.',
          'Confirm to create the invoice.',
        ],
      },
      '## Pay your invoice',
      'For Naira invoices, Acumeet creates a virtual account just for that invoice through Paystack. Transfer the exact amount in one payment before it expires and payment is confirmed automatically.',
      {
        note: 'For USD invoices, pay using the bank details on the invoice, then select Mark invoice as paid and upload your receipt.',
      },
    ],
    related: [
      'See your plan, usage and seats',
      'Buy more storage minutes',
      'Upgrade your plan',
    ],
  },

  /* ---------------------------------------------------------------- Troubleshooting */
  {
    collection: 'troubleshooting',
    title: 'Why a meeting shows as missed or incomplete',
    lead: 'The Missed & incomplete tab tells you why a meeting wasn’t fully captured and what to do next.',
    updated: '8 Dec 2026',
    minutes: 4,
    body: [
      '## Find the meeting',
      'Go to Reports and select Missed & incomplete. Each meeting shows the reason and the action you can take.',
      M('app.acumeet.ai/reports/missed', 'Why a meeting shows as missed or incomplete'),
      '## Common reasons',
      'Couldn’t join: Acumeet was left in the waiting room. Removed by host: only part of the meeting was captured. Auto-join off: your join rules excluded it. Blocked by host policy: the host doesn’t allow external bots. Calendar sync failed: your calendar disconnected.',
      '## Fix it',
      'Use the action beside each meeting, such as Upload recording, View partial report, Update join rules, Reconnect calendar or Re-generate report.',
      { note: 'Cancelled meetings and meetings no one joined don’t use any minutes.' },
    ],
    related: [
      'Acumeet didn’t join my meeting automatically',
      'Reconnect your calendar',
      'Recover a meeting with an upload',
    ],
  },
  {
    collection: 'troubleshooting',
    title: 'Reconnect your calendar',
    lead: 'If meetings stop appearing, or Reports shows Calendar sync failed, your calendar connection has expired.',
    updated: '8 Dec 2026',
    minutes: 2,
    body: [
      '## Why it happens',
      'Calendar connections expire if you change your password, your IT team changes sign-in policies, or Acumeet’s access is removed from your Google or Microsoft account.',
      M('app.acumeet.ai/settings/integrations', 'Choosing a calendar to reconnect'),
      '## Reconnect',
      {
        steps: [
          'In Reports › Missed & incomplete, select Reconnect calendar next to the meeting.',
          'Choose Google Calendar or Outlook Calendar and sign in again.',
          'Allow access. New meetings appear within a few minutes.',
        ],
      },
      '## Check your join settings',
      'After reconnecting, check which meetings Acumeet joins and who it shares notes with.',
    ],
    related: [
      'Why a meeting shows as missed or incomplete',
      'Acumeet didn’t join my meeting automatically',
      'Recover a meeting with an upload',
    ],
  },

  /* ---------------------------------------------------------------- FAQs */
  {
    collection: 'faqs',
    title: 'Does Acumeet train AI on my meetings?',
    lead: 'No. Acumeet does not retain, train on or share your meeting data.',
    updated: '8 Dec 2026',
    minutes: 2,
    body: [
      '## The short answer',
      'No. Your recordings, transcripts and summaries are only used to create your reports. Acumeet doesn’t use them to train AI models or share them with anyone else.',
      M('app.acumeet.ai/settings/data-storage', 'Data & Storage settings'),
      '## How your data is protected',
      'Sensitive details can be redacted before anything is saved. On enterprise plans you can keep recordings in your own cloud storage and encrypt them with your own keys, so you stay in control.',
      '## Learn more',
      'Visit our Trust Center for certifications, data residency and the list of subprocessors.',
    ],
    related: [
      'Who can see my meeting reports?',
      'What happens when I run out of minutes?',
      'Which meeting platforms does Acumeet work with?',
    ],
  },
  {
    collection: 'faqs',
    title: 'Who can see my meeting reports?',
    lead: 'Your workspace settings decide who owns a report and who can open it.',
    updated: '8 Dec 2026',
    minutes: 2,
    body: [
      '## By default',
      'The meeting host usually owns the report, and attendees from your workspace can see it.',
      M('app.acumeet.ai/team/settings', 'Meeting Report Access settings'),
      '## What admins control',
      'Admins choose which roles can view or edit transcripts, audio and video playback, and team reports. Individuals only see their own reports unless one is shared with them.',
      '## Sharing',
      'Select Share on a report to give someone access. Reports shared with you appear under Reports › Shared with me.',
    ],
    related: [
      'Does Acumeet train AI on my meetings?',
      'What happens when I run out of minutes?',
      'Which meeting platforms does Acumeet work with?',
    ],
  },
  {
    collection: 'faqs',
    title: 'What happens when I run out of minutes?',
    lead: 'When your storage minutes run out, new meetings stop saving until you top up or upgrade.',
    updated: '8 Dec 2026',
    minutes: 2,
    body: [
      '## Storage minutes',
      'Once you’ve used all your storage minutes, new meetings stop saving. Plans and Billing warns you before that happens.',
      M('app.acumeet.ai/settings/billing', 'Plan usage in Plans and Billing'),
      '## Upload minutes',
      'Upload minutes reset each billing period. Extra upload minutes are billed per minute.',
      '## Get more minutes',
      'Buy a one-off top-up from Plans and Billing › Buy more minutes, or change to a plan with a bigger allowance.',
    ],
    related: [
      'Does Acumeet train AI on my meetings?',
      'Who can see my meeting reports?',
      'Which meeting platforms does Acumeet work with?',
    ],
  },

  /* ---------------------------------------------------------------- Developers and API */
  {
    collection: 'developers-and-api',
    title: 'Authenticate with the Acumeet API',
    lead: 'Every request to the Acumeet API uses a secret API key sent as a bearer token. Here’s how to create one and make your first call.',
    updated: '2 Dec 2026',
    minutes: 5,
    body: [
      '## Create an API key',
      {
        steps: [
          'Go to Settings › Developers › API keys.',
          'Select Create key, name it and choose its scopes, such as meetings:read or reports:read.',
          'Copy the key. It’s only shown once.',
        ],
      },
      {
        label: 'terminal',
        caption: 'Screenshot · Authenticating a request with curl',
        code: [
          '# List your most recent meetings',
          'curl https://api.acumeet.ai/v1/meetings \\',
          '  -H "Authorization: Bearer acu_live_8f3k…" \\',
          '  -H "Accept: application/json"',
          '',
          '{',
          '  "data": [{',
          '    "id": "mtg_2291",',
          '    "title": "Client onboarding call",',
          '    "status": "report_ready"',
          '  }],',
          '  "next_cursor": "c_8Hq2"',
          '}',
        ],
      },
      '## Make your first request',
      'Send the key in the Authorization header as a bearer token. All requests must use HTTPS. Requests without a valid key return 401 Unauthorized.',
      '## Keep keys safe',
      'Store keys in a secrets manager or environment variable, never in client-side code. Rotate keys regularly and revoke any you no longer use.',
      { note: 'Test keys start with acu_test_ and only return sample data.' },
    ],
    related: [
      'Receive webhooks when a report is ready',
      'API rate limits and pagination',
      'List meetings and reports',
    ],
  },
  {
    collection: 'developers-and-api',
    title: 'Receive webhooks when a report is ready',
    lead: 'Webhooks tell your systems the moment a transcript, summary or action item is ready, so you don’t need to poll the API.',
    updated: '2 Dec 2026',
    minutes: 6,
    body: [
      '## Add an endpoint',
      {
        steps: [
          'Go to Settings › Developers › Webhooks and select Add endpoint.',
          'Enter your HTTPS URL.',
          'Choose events, such as report.ready, transcript.ready or action_item.created.',
          'Copy the signing secret.',
        ],
      },
      {
        label: 'webhook',
        caption: 'Screenshot · A report.ready webhook payload',
        code: [
          'POST /your-endpoint',
          'Acumeet-Signature: t=1733650000,v1=5c9e…',
          '',
          '{',
          '  "type": "report.ready",',
          '  "created": "2026-12-08T10:42:00Z",',
          '  "data": {',
          '    "meeting_id": "mtg_2291",',
          '    "summary_url": "https://app.acumeet.ai/r/2291",',
          '    "action_items": 6',
          '  }',
          '}',
        ],
      },
      '## Verify the signature',
      'Each request has an Acumeet-Signature header. Compute an HMAC-SHA256 of the timestamp and raw body with your signing secret and compare it to v1. Reject requests older than five minutes.',
      '## Retries',
      'Return a 2xx status within 10 seconds. If you don’t, we retry with backoff for up to 24 hours. You can see every delivery and resend it from the endpoint’s log.',
    ],
    related: [
      'Authenticate with the Acumeet API',
      'API rate limits and pagination',
      'List meetings and reports',
    ],
  },
  {
    collection: 'developers-and-api',
    title: 'API rate limits and pagination',
    lead: 'Limits keep the API fast for everyone. Here’s how many requests you can make, and how to page through long lists.',
    updated: '2 Dec 2026',
    minutes: 3,
    body: [
      '## Rate limits',
      'Each API key can make 600 requests per minute. Every response includes headers showing your limit, what’s left and when it resets.',
      {
        label: 'response headers',
        caption: 'Screenshot · Rate limit headers and cursor pagination',
        code: [
          'HTTP/2 200',
          'X-RateLimit-Limit: 600',
          'X-RateLimit-Remaining: 584',
          'X-RateLimit-Reset: 1733650060',
          '',
          '# Next page',
          'GET /v1/meetings?limit=50&cursor=c_8Hq2',
          '',
          'HTTP/2 429  Too Many Requests',
          'Retry-After: 12',
        ],
      },
      '## Handling 429 responses',
      'If you go over the limit you get 429 Too Many Requests. Wait for the number of seconds in Retry-After, then try again, ideally with exponential backoff.',
      '## Pagination',
      'List endpoints return up to 50 items by default (maximum 100). Pass the next_cursor value as cursor to get the next page. When next_cursor is null, you’ve reached the end.',
    ],
    related: [
      'Authenticate with the Acumeet API',
      'Receive webhooks when a report is ready',
      'List meetings and reports',
    ],
  },
];
