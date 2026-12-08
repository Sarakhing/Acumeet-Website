/**
 * Help Center collections (Figma "15 · Help Center — Collections", 406:65574). Each collection has a
 * page at /help-center/{slug} listing its articles; rows with an article page (articles.js) link to
 * it, the rest are listed as in the design without a link.
 *
 *   tint / visual: header colour and pattern on the directory card (see HelpCenter.jsx)
 *   count:         added below from rows, so the cards and headers always match the list
 *   rows:          [title, summary, minutes] in list order
 */
export const ROW_DATES = [
  '2 Dec 2026',
  '28 Nov 2026',
  '19 Nov 2026',
  '12 Nov 2026',
  '4 Nov 2026',
  '30 Oct 2026',
];

const LIST = [
  {
    slug: 'getting-started',
    title: 'Getting started',
    body: 'Set up your workspace, connect your calendar and capture your first meeting in about ten minutes.',
    lead: 'Create your account, sign in, connect your calendar and choose how Acumeet works for you.',
    icon: 'lightning',
    tint: 'amber',
    visual: 'dots',
    rows: [
      [
        'Create your Acumeet account',
        'Sign up with Google, Microsoft, Slack or your company’s single sign-on.',
        3,
      ],
      ['Sign in to Acumeet', 'Sign in with the account you signed up with, or with SSO.', 2],
      [
        'Connect your calendar and set your preferences',
        'Connect Google Calendar or Outlook and choose which meetings Acumeet joins.',
        4,
      ],
      [
        'Why Acumeet needs calendar access',
        'So it knows which meetings to join. You choose which ones.',
        2,
      ],
      [
        'Get to know your Home page',
        'Recent meetings, tasks, insights and your upcoming schedule in one place.',
        3,
      ],
      ['Download the mobile app', 'Capture meetings and check summaries on the go.', 2],
    ],
  },
  {
    slug: 'meetings-and-capture',
    title: 'Meetings and capture',
    body: 'How Acumeet joins Teams, Zoom and Google Meet calls, records them, and handles uploads.',
    lead: 'How Acumeet joins Teams, Zoom and Google Meet calls, records them, and handles uploads.',
    icon: 'video-camera',
    tint: 'blue',
    visual: 'bars',
    rows: [
      [
        'Find your upcoming and past meetings',
        'See every meeting on your calendar, who’s attending and whether Acumeet will join.',
        3,
      ],
      [
        'Choose which meetings Acumeet joins',
        'Turn Acumeet on or off for any meeting, and follow meetings that move.',
        3,
      ],
      [
        'Add Acumeet to a meeting that has already started',
        'Send Acumeet into a live call with the meeting link.',
        2,
      ],
      ['Upload a recording', 'Get a transcript and summary from an audio or video file.', 3],
      [
        'Follow a meeting live',
        'Watch the live transcript and ask Atlas questions while the meeting runs.',
        3,
      ],
      [
        'What the sensitivity tags mean',
        'How Public, Internal, Sensitive and Confidential tags are used.',
        2,
      ],
    ],
  },
  {
    slug: 'transcripts-and-summaries',
    title: 'Transcripts and summaries',
    body: 'Speaker-labelled transcripts, summary templates, decisions and highlights after every call.',
    lead: 'Speaker-labelled transcripts, summary templates, decisions and highlights after every call.',
    icon: 'file-text',
    tint: 'pink',
    visual: 'rings',
    rows: [
      [
        'Read your meeting summary',
        'Scores, an overview, key insights with timestamps, action items and follow-ups.',
        4,
      ],
      [
        'Search, copy and download a transcript',
        'Find who said what, jump to the moment and export the text.',
        3,
      ],
      [
        'Jump to key moments with highlights',
        'Action items, questions, insights and friction points pulled out for you.',
        3,
      ],
      ['Change your report language', 'Switch the language a report is shown in.', 2],
      ['Share a report', 'Send a report to teammates or people outside your workspace.', 2],
      [
        'Understand Quality, Sentiment and Engagement',
        'What each meeting score measures and how to read it.',
        3,
      ],
    ],
  },
  {
    slug: 'atlas',
    title: 'Atlas',
    body: 'Ask questions across past meetings and get answers with sources you can open and check.',
    lead: 'Ask questions across past meetings and get answers with sources you can open and check.',
    icon: 'sparkle',
    tint: 'pink',
    visual: 'dots',
    rows: [
      [
        'Ask Atlas about your meetings',
        'Ask anything about your conversations and get answers from your meetings.',
        3,
      ],
      [
        'Get more from Atlas answers',
        'Read breakdowns, follow up and keep the conversation going.',
        2,
      ],
      [
        'Ask Atlas about a single meeting',
        'Use the Atlas panel in any report to ask about that meeting only.',
        2,
      ],
      [
        'Write a follow-up email with Atlas',
        'Turn a meeting into a ready-to-send follow-up in seconds.',
        2,
      ],
      ['Filter Atlas by date and source', 'Point Atlas at the right meetings before you ask.', 2],
      ['Start a new Atlas conversation', 'Clear the slate and start a fresh conversation.', 1],
    ],
  },
  {
    slug: 'action-items-and-analytics',
    title: 'Action items and analytics',
    body: 'Track owners and due dates, push tasks to Jira or Asana, and read engagement trends.',
    lead: 'Track owners and due dates, push tasks to Jira or Asana, and read engagement trends.',
    icon: 'list-checks',
    tint: 'green',
    visual: 'drift',
    rows: [
      [
        'Review and assign action items',
        'Owners, due dates and priorities for every commitment made in a meeting.',
        3,
      ],
      [
        'Understand meeting analytics',
        'Participation, talk time, sentiment and tone for each meeting.',
        3,
      ],
      ['See team analytics', 'Meeting trends, heatmaps and sentiment across your workspace.', 3],
      ['Add a task to a meeting', 'Create your own task alongside the AI-detected ones.', 2],
      ['Export analytics to CSV', 'Download insights for your own analysis.', 2],
      [
        'Turn affective metrics on or off',
        'Choose whether to capture quality, engagement and sentiment.',
        2,
      ],
    ],
  },
  {
    slug: 'integrations',
    title: 'Integrations',
    body: 'Connect calendars, video platforms, CRMs and project tools, and keep everything in sync.',
    lead: 'Connect calendars, video platforms, CRMs and project tools, and keep everything in sync.',
    icon: 'plugs-connected',
    tint: 'peach',
    visual: 'bars',
    rows: [
      ['Connect Asana', 'Send meeting action items straight to an Asana project.', 3],
      ['Connect Jira', 'Turn meeting outcomes into Jira issues.', 3],
      [
        'Connect Microsoft To Do or Google Tasks',
        'Export action items to your personal task list.',
        2,
      ],
      ['Connect Slack', 'Share recaps to channels and add Slack as an Atlas source.', 2],
      ['Connect Microsoft Planner', 'Create Planner tasks from meetings.', 2],
      ['Find an integration', 'Search and filter the apps Acumeet works with.', 1],
    ],
  },
  {
    slug: 'administration',
    title: 'Administration',
    body: 'Manage members, roles, SSO, auto-join rules and workspace settings as an admin.',
    lead: 'Manage members, roles, SSO, auto-join rules and workspace settings as an admin.',
    icon: 'users-three',
    tint: 'blue',
    visual: 'rings',
    rows: [
      ['Invite teammates to your workspace', 'Add people by email and choose their role.', 3],
      [
        'Set roles and report access',
        'Decide who owns reports and who can see transcripts and recordings.',
        4,
      ],
      [
        'Automate meetings with the Rules Engine',
        'Route, tag and share meetings automatically.',
        4,
      ],
      ['Create a workspace', 'Set up a separate workspace for a team or department.', 2],
      ['Remove a teammate', 'Remove access and free up a seat.', 2],
      ['Manage user groups', 'Group people to share reports and analytics.', 2],
    ],
  },
  {
    slug: 'security-and-privacy',
    title: 'Security and privacy',
    body: 'Encryption, redaction, retention, BYOK and exactly how your meeting data is handled.',
    lead: 'Encryption, redaction, retention, BYOK and exactly how your meeting data is handled.',
    icon: 'shield-check',
    tint: 'pink',
    visual: 'rings',
    rows: [
      [
        'Turn on redaction and choose compliance packs',
        'Mask personal and financial details automatically.',
        4,
      ],
      ['Review redactions after a meeting', 'Check each detected item and redact or ignore it.', 4],
      [
        'Store recordings in your own cloud (BYOS)',
        'Keep recordings in Amazon S3, Google Cloud Storage or Azure.',
        5,
      ],
      ['View the redaction audit log', 'See a full record of every redaction.', 2],
      ['Bring your own key (BYOK)', 'Encrypt meeting data with keys from your own KMS.', 4],
      [
        'Add terms to the custom dictionary',
        'Always redact project names and other sensitive terms.',
        2,
      ],
    ],
  },
  {
    slug: 'billing-and-plans',
    title: 'Billing and plans',
    body: 'Plans, meeting minutes, invoices, add-ons and how storage usage is counted.',
    lead: 'Plans, meeting minutes, invoices, add-ons and how storage usage is counted.',
    icon: 'storefront',
    tint: 'green',
    visual: 'dots',
    rows: [
      [
        'See your plan, usage and seats',
        'Your plan, renewal date, minutes used and seats in one place.',
        3,
      ],
      ['Buy more storage minutes', 'Add a one-off top-up that never expires.', 2],
      [
        'Pay by invoice in Naira or US dollars',
        'Pay yearly and Business plans by bank transfer.',
        4,
      ],
      ['Change or cancel your plan', 'Upgrade, downgrade or switch billing period.', 3],
      ['Add or remove seats', 'Change how many people your plan covers.', 2],
      ['Download invoices and receipts', 'Get a copy of any invoice or receipt.', 1],
    ],
  },
  {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    body: 'Fix capture failures, missing transcripts, calendar sync issues and sign-in problems.',
    lead: 'Fix capture failures, missing transcripts, calendar sync issues and sign-in problems.',
    icon: 'wrench',
    tint: 'peach',
    visual: 'drift',
    rows: [
      [
        'Why a meeting shows as missed or incomplete',
        'Find the reason a meeting wasn’t fully captured and fix it.',
        4,
      ],
      [
        'Acumeet didn’t join my meeting automatically',
        'Check your join settings, the meeting and your calendar.',
        3,
      ],
      [
        'Reconnect your calendar',
        'Fix meetings that stopped appearing or show Calendar sync failed.',
        2,
      ],
      ['Recover a meeting with an upload', 'Upload the recording to get your report anyway.', 2],
      [
        'Acumeet was removed from a meeting',
        'What happens to a partial report and how to avoid it.',
        2,
      ],
      ['My report failed to generate', 'Re-generate a report after a processing error.', 2],
    ],
  },
  {
    slug: 'faqs',
    title: 'FAQs',
    body: 'Quick answers to the questions teams ask most in their first few weeks with Acumeet.',
    lead: 'Quick answers to the questions teams ask most in their first few weeks with Acumeet.',
    icon: 'lifebuoy',
    tint: 'peach',
    visual: 'rings',
    rows: [
      [
        'Does Acumeet train AI on my meetings?',
        'No. Acumeet doesn’t retain, train on or share your meeting data.',
        2,
      ],
      [
        'Who can see my meeting reports?',
        'How ownership, roles and sharing decide who sees a report.',
        2,
      ],
      [
        'What happens when I run out of minutes?',
        'What stops, what keeps working and how to top up.',
        2,
      ],
      [
        'Which meeting platforms does Acumeet work with?',
        'Microsoft Teams, Zoom, Google Meet and more.',
        1,
      ],
      ['Can I use Acumeet on my phone?', 'Capture and review meetings with the mobile app.', 1],
      [
        'Which languages does Acumeet support?',
        'Transcription and summaries in your meeting language.',
        1,
      ],
    ],
  },
  {
    slug: 'developers-and-api',
    title: 'Developers and API',
    body: 'REST API, webhooks and authentication for building on top of Acumeet.',
    lead: 'REST API, webhooks and authentication for building on top of Acumeet.',
    icon: 'cpu',
    tint: 'dark',
    visual: 'dots',
    rows: [
      ['Authenticate with the Acumeet API', 'Create an API key and make your first request.', 5],
      ['Receive webhooks when a report is ready', 'Subscribe to events and verify signatures.', 6],
      ['API rate limits and pagination', 'Limits per plan and how to page through results.', 3],
      ['List meetings and reports', 'Endpoints for meetings, transcripts and summaries.', 4],
      ['Create an action item through the API', 'Add tasks to a meeting from your own tools.', 3],
      ['API changelog', 'What changed in each API version.', 2],
    ],
  },
];

export const COLLECTIONS = LIST.map((c) => ({ ...c, count: c.rows.length }));
